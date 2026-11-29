#include "format.h"

#include <algorithm>
#include <cctype>

namespace inventory {

std::string formatNumber(long long value) {
    const bool negative = value < 0;
    const unsigned long long absolute =
        static_cast<unsigned long long>(negative ? -value : value);
    const std::string digits = std::to_string(absolute);

    std::string grouped;
    grouped.reserve(digits.size() + digits.size() / 3);
    int counter = 0;
    for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
        if (counter == 3) {
            grouped.push_back(',');
            counter = 0;
        }
        grouped.push_back(*it);
        ++counter;
    }
    std::reverse(grouped.begin(), grouped.end());
    return negative ? "-" + grouped : grouped;
}

std::string toLowerAscii(std::string text) {
    std::transform(text.begin(), text.end(), text.begin(), [](unsigned char ch) {
        return static_cast<char>(std::tolower(ch));
    });
    return text;
}

bool containsIgnoreCase(const std::string& haystack, const std::string& needle) {
    return toLowerAscii(haystack).find(toLowerAscii(needle)) != std::string::npos;
}

std::string trim(const std::string& text) {
    const auto isSpace = [](unsigned char ch) { return std::isspace(ch) != 0; };
    const auto first = std::find_if_not(text.begin(), text.end(), isSpace);
    const auto last = std::find_if_not(text.rbegin(), text.rend(), isSpace).base();
    if (first >= last) {
        return {};
    }
    return std::string(first, last);
}

}  // namespace inventory
