#include "search.h"

#include <algorithm>
#include <cctype>
#include <cmath>
#include <set>
#include <stdexcept>

namespace search {
namespace {

const std::set<std::string>& stopWords() {
    static const std::set<std::string> words = {
        "و", "در", "به", "از", "که", "این", "را", "با", "است", "برای", "آن", "یک",
        "تا", "هم", "بر", "اما", "یا", "the", "a", "an", "of", "to", "and", "is",
        "in", "for", "on", "with",
    };
    return words;
}

void replaceAll(std::string& text, const std::string& from, const std::string& to) {
    if (from.empty()) {
        return;
    }
    std::string::size_type pos = 0;
    while ((pos = text.find(from, pos)) != std::string::npos) {
        text.replace(pos, from.size(), to);
        pos += to.size();
    }
}

/// یکسان‌سازی حروف عربی/فارسی و تبدیل نقطه‌گذاری چندبایتی به فاصله.
std::string normalize(std::string_view text) {
    std::string out(text);
    replaceAll(out, "\xD9\x8A", "\xDB\x8C");  // ي → ی
    replaceAll(out, "\xD9\x83", "\xDA\xA9");  // ك → ک
    static const char* separators[] = {
        "\xE2\x80\x8C",                      // نیم‌فاصله
        "\xC2\xAB", "\xC2\xBB",              // « »
        "\xD8\x8C", "\xD8\x9B", "\xD8\x9F",  // ، ؛ ؟
        "\xE2\x80\x8E", "\xE2\x80\x8F", "\xE2\x80\xA6",
    };
    for (const char* separator : separators) {
        replaceAll(out, separator, " ");
    }
    return out;
}

std::string toLowerAscii(const std::string& text) {
    std::string out = text;
    for (char& ch : out) {
        if (ch >= 'A' && ch <= 'Z') {
            ch = static_cast<char>(ch - 'A' + 'a');
        }
    }
    return out;
}

std::size_t editDistance(const std::string& lhs, const std::string& rhs, std::size_t cutoff) {
    if (lhs.size() > rhs.size() + cutoff || rhs.size() > lhs.size() + cutoff) {
        return cutoff + 1;
    }
    std::vector<std::size_t> previous(rhs.size() + 1);
    std::vector<std::size_t> current(rhs.size() + 1);
    for (std::size_t j = 0; j <= rhs.size(); ++j) {
        previous[j] = j;
    }
    for (std::size_t i = 1; i <= lhs.size(); ++i) {
        current[0] = i;
        std::size_t rowMin = current[0];
        for (std::size_t j = 1; j <= rhs.size(); ++j) {
            const std::size_t cost = lhs[i - 1] == rhs[j - 1] ? 0 : 1;
            current[j] = std::min({previous[j] + 1, current[j - 1] + 1,
                                   previous[j - 1] + cost});
            rowMin = std::min(rowMin, current[j]);
        }
        if (rowMin > cutoff) {
            return cutoff + 1;
        }
        previous.swap(current);
    }
    return previous[rhs.size()];
}

std::string makeSnippet(const std::string& body, const std::vector<std::string>& terms,
                        std::size_t width) {
    const std::string lower = toLowerAscii(body);
    std::size_t best = std::string::npos;
    for (const std::string& term : terms) {
        if (term.empty()) {
            continue;
        }
        const std::size_t pos = lower.find(toLowerAscii(term));
        if (pos != std::string::npos && (best == std::string::npos || pos < best)) {
            best = pos;
        }
    }
    std::size_t start = (best != std::string::npos && best > width / 4) ? best - width / 4 : 0;
    while (start < body.size() && (static_cast<unsigned char>(body[start]) & 0xC0) == 0x80) {
        ++start;  // بیرون نیفتادن از مرز نویسهٔ UTF-8
    }
    std::size_t end = std::min(body.size(), start + width);
    while (end < body.size() && (static_cast<unsigned char>(body[end]) & 0xC0) == 0x80) {
        ++end;
    }
    std::string out = body.substr(start, end - start);
    for (char& ch : out) {
        if (ch == '\n' || ch == '\r' || ch == '\t') {
            ch = ' ';
        }
    }
    if (start > 0) {
        out = "… " + out;
    }
    if (end < body.size()) {
        out += " …";
    }
    return out;
}

struct QueryPart {
    bool phrase = false;
    bool required = false;
    bool excluded = false;
    std::vector<std::string> words;
};

}  // namespace

std::vector<std::string> tokenize(std::string_view text) {
    const std::string normalized = normalize(text);
    std::vector<std::string> tokens;
    std::string current;
    const auto flush = [&]() {
        if (current.empty()) {
            return;
        }
        if (stopWords().count(current) == 0) {
            tokens.push_back(current);
        }
        current.clear();
    };
    for (const unsigned char ch : normalized) {
        if (ch >= 0x80) {
            current.push_back(static_cast<char>(ch));
        } else if (std::isalnum(ch) != 0) {
            current.push_back(static_cast<char>(std::tolower(ch)));
        } else {
            flush();
        }
    }
    flush();
    return tokens;
}

Index::Index() = default;

std::size_t Index::add(const std::string& title, const std::string& body) {
    const std::size_t id = docs_.size();
    docs_.push_back({id, title, body});

    std::vector<std::string> tokens = tokenize(title + " " + body);
    totalTokens_ += tokens.size();
    for (const std::string& token : tokens) {
        TermEntry& entry = terms_[token];
        if (!entry.postings.empty() && entry.postings.back().docId == id) {
            ++entry.postings.back().tf;
        } else {
            entry.postings.push_back({id, 1});
        }
    }
    tokens_.push_back(std::move(tokens));
    return id;
}

const Document& Index::document(std::size_t id) const {
    if (id >= docs_.size()) {
        throw std::out_of_range("شناسهٔ سند " + std::to_string(id) + " وجود ندارد");
    }
    return docs_[id];
}

std::size_t Index::tf(std::size_t docId, const std::string& term) const {
    const auto it = terms_.find(term);
    if (it == terms_.end()) {
        return 0;
    }
    for (const Posting& posting : it->second.postings) {
        if (posting.docId == docId) {
            return posting.tf;
        }
    }
    return 0;
}

double Index::idf(const std::string& term) const {
    const auto it = terms_.find(term);
    const double documents = static_cast<double>(docs_.size());
    const double frequency = (it == terms_.end()) ? 0.0 : static_cast<double>(it->second.postings.size());
    return std::log(1.0 + (documents - frequency + 0.5) / (frequency + 0.5));
}

double Index::averageLength() const noexcept {
    if (docs_.empty()) {
        return 1.0;
    }
    return static_cast<double>(totalTokens_) / static_cast<double>(docs_.size());
}

double Index::bm25(std::size_t docId, const std::string& term) const {
    const std::size_t frequency = tf(docId, term);
    if (frequency == 0) {
        return 0.0;
    }
    constexpr double k1 = 1.2;
    constexpr double b = 0.75;
    const double length = static_cast<double>(tokens_[docId].size());
    const double denominator = static_cast<double>(frequency) +
                               k1 * (1.0 - b + b * (length / averageLength()));
    return idf(term) * (static_cast<double>(frequency) * (k1 + 1.0)) / denominator;
}

bool Index::hasPhrase(std::size_t docId, const std::vector<std::string>& phrase) const {
    if (phrase.empty()) {
        return false;
    }
    const std::vector<std::string>& tokens = tokens_[docId];
    if (tokens.size() < phrase.size()) {
        return false;
    }
    for (std::size_t start = 0; start + phrase.size() <= tokens.size(); ++start) {
        bool match = true;
        for (std::size_t k = 0; k < phrase.size(); ++k) {
            if (tokens[start + k] != phrase[k]) {
                match = false;
                break;
            }
        }
        if (match) {
            return true;
        }
    }
    return false;
}

std::vector<Hit> Index::search(const std::string& query, std::size_t limit) const {
    const auto expandPrefix = [this](const std::string& prefix) {
        std::vector<std::string> expanded;
        for (auto it = terms_.lower_bound(prefix); it != terms_.end() && expanded.size() < 8;
             ++it) {
            if (it->first.compare(0, prefix.size(), prefix) != 0) {
                break;
            }
            expanded.push_back(it->first);
        }
        return expanded;
    };

    std::vector<QueryPart> parts;
    std::size_t i = 0;
    while (i < query.size()) {
        while (i < query.size() && std::isspace(static_cast<unsigned char>(query[i])) != 0) {
            ++i;
        }
        if (i >= query.size()) {
            break;
        }
        bool required = false;
        bool excluded = false;
        if (query[i] == '+' && i + 1 < query.size() &&
            std::isspace(static_cast<unsigned char>(query[i + 1])) == 0) {
            required = true;
            ++i;
        } else if (query[i] == '-' && i + 1 < query.size() &&
                   std::isspace(static_cast<unsigned char>(query[i + 1])) == 0) {
            excluded = true;
            ++i;
        }
        if (query[i] == '"') {
            ++i;
            std::string phraseText;
            while (i < query.size() && query[i] != '"') {
                phraseText.push_back(query[i++]);
            }
            if (i < query.size()) {
                ++i;
            }
            std::vector<std::string> phrase = tokenize(phraseText);
            if (!phrase.empty()) {
                QueryPart part;
                part.phrase = true;
                part.required = required;
                part.excluded = excluded;
                part.words = std::move(phrase);
                parts.push_back(part);
            }
            continue;
        }
        std::string word;
        while (i < query.size() && std::isspace(static_cast<unsigned char>(query[i])) == 0) {
            word.push_back(query[i++]);
        }
        bool prefixSearch = false;
        if (!word.empty() && word.back() == '*') {
            prefixSearch = true;
            word.pop_back();
        }
        const std::vector<std::string> base = tokenize(word);
        if (base.empty()) {
            continue;
        }
        QueryPart part;
        part.required = required;
        part.excluded = excluded;
        part.words = prefixSearch ? expandPrefix(base.front()) : base;
        if (!prefixSearch && part.words.size() > 1) {
            // یک «واژه» که چند توکن می‌دهد (مثلاً C++) به‌صورت OR بررسی می‌شود.
        }
        if (!part.words.empty()) {
            parts.push_back(part);
        }
    }

    std::vector<std::string> positiveTerms;
    for (const QueryPart& part : parts) {
        if (!part.excluded) {
            positiveTerms.insert(positiveTerms.end(), part.words.begin(), part.words.end());
        }
    }

    std::vector<Hit> hits;
    for (std::size_t docId = 0; docId < docs_.size(); ++docId) {
        bool acceptable = true;
        double score = 0.0;
        for (const QueryPart& part : parts) {
            if (part.phrase) {
                const bool presence = hasPhrase(docId, part.words);
                if (part.excluded && presence) {
                    acceptable = false;
                    break;
                }
                if (part.required && !presence) {
                    acceptable = false;
                    break;
                }
                if (presence) {
                    double phraseScore = 0.0;
                    for (const std::string& word : part.words) {
                        phraseScore += bm25(docId, word);
                    }
                    score += phraseScore * 1.5;  // جایزهٔ مجاورت
                }
                continue;
            }
            bool present = false;
            double best = 0.0;
            for (const std::string& word : part.words) {
                const double value = bm25(docId, word);
                if (value > 0.0) {
                    present = true;
                    best = std::max(best, value);
                }
            }
            if (part.excluded && present) {
                acceptable = false;
                break;
            }
            if (part.required && !present) {
                acceptable = false;
                break;
            }
            score += best;
        }
        if (!acceptable || score <= 0.0) {
            continue;
        }
        Hit hit;
        hit.docId = docId;
        hit.score = score;
        hit.snippet = makeSnippet(docs_[docId].body, positiveTerms, 88);
        hits.push_back(std::move(hit));
    }

    std::sort(hits.begin(), hits.end(), [](const Hit& lhs, const Hit& rhs) {
        if (lhs.score != rhs.score) {
            return lhs.score > rhs.score;
        }
        return lhs.docId < rhs.docId;
    });
    if (hits.size() > limit) {
        hits.resize(limit);
    }
    return hits;
}

std::string Index::suggest(const std::string& word) const {
    const std::vector<std::string> query = tokenize(word);
    if (query.empty()) {
        return "";
    }
    const std::string& target = query.front();
    std::string best;
    std::size_t bestDistance = 3;
    std::size_t bestFrequency = 0;
    for (const auto& entry : terms_) {
        const std::size_t distance = editDistance(target, entry.first, 2);
        if (distance > 2) {
            continue;
        }
        const std::size_t frequency = entry.second.postings.size();
        if (distance < bestDistance || (distance == bestDistance && frequency > bestFrequency)) {
            bestDistance = distance;
            bestFrequency = frequency;
            best = entry.first;
        }
    }
    return best;
}

std::size_t Index::postings() const {
    std::size_t total = 0;
    for (const auto& entry : terms_) {
        total += entry.second.postings.size();
    }
    return total;
}

}  // namespace search
