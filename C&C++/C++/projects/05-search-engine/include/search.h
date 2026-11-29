#pragma once

#include <cstddef>
#include <map>
#include <string>
#include <string_view>
#include <vector>

namespace search {

struct Document {
    std::size_t id = 0;
    std::string title;
    std::string body;
};

struct Hit {
    std::size_t docId = 0;
    double score = 0.0;
    std::string snippet;
};

struct Posting {
    std::size_t docId = 0;
    std::size_t tf = 0;
};

/// متن را به توکن‌های عادی‌شده (حروف کوچک، بدون نقطه‌گذاری و ایست‌واژه) می‌شکند.
std::vector<std::string> tokenize(std::string_view text);

/// ایندکس معکوس با امتیازدهی BM25.
class Index {
public:
    Index();

    /// سند را اضافه می‌کند و شناسهٔ آن را برمی‌گرداند.
    std::size_t add(const std::string& title, const std::string& body);
    std::size_t size() const noexcept { return docs_.size(); }
    const Document& document(std::size_t id) const;

    /// پرس‌وجو با پشتیبانی از `"عبارت"`، `واژه*`، `+الزامی` و `-مستثنی`.
    std::vector<Hit> search(const std::string& query, std::size_t limit = 5) const;

    /// نزدیک‌ترین واژهٔ واژگان (فاصلهٔ لِوِنشتاین ≤ ۲).
    std::string suggest(const std::string& word) const;

    double idf(const std::string& term) const;
    std::size_t vocabulary() const noexcept { return terms_.size(); }
    std::size_t postings() const;
    double averageLength() const noexcept;

private:
    struct TermEntry {
        std::vector<Posting> postings;
    };

    std::size_t tf(std::size_t docId, const std::string& term) const;
    bool hasPhrase(std::size_t docId, const std::vector<std::string>& phrase) const;
    double bm25(std::size_t docId, const std::string& term) const;

    std::vector<Document> docs_;
    std::vector<std::vector<std::string>> tokens_;
    std::map<std::string, TermEntry> terms_;
    std::size_t totalTokens_ = 0;
};

}  // namespace search
