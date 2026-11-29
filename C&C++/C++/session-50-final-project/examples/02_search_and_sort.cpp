// جلسهٔ ۵۰ — جستجوی جزئی و مرتب‌سازی، همان دو عملیاتی که Library انجام می‌دهد
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
#include <vector>

namespace {

struct Record {
    std::string title;
    int year;
};

bool containsIgnoreCase(const std::string& text, const std::string& query) {
    const auto lower = [](unsigned char ch) { return static_cast<char>(std::tolower(ch)); };

    std::string haystack = text;
    std::string needle = query;
    std::transform(haystack.begin(), haystack.end(), haystack.begin(), lower);
    std::transform(needle.begin(), needle.end(), needle.begin(), lower);
    return haystack.find(needle) != std::string::npos;
}

} // namespace

int main() {
    const std::vector<Record> records{{"C++ Primer", 2013},
                                      {"Effective Modern C++", 2014},
                                      {"The C++ Programming Language", 2013},
                                      {"Clean Code", 2008}};

    std::cout << "  جستجوی \"modern\":\n";
    for (const Record& record : records) {
        if (containsIgnoreCase(record.title, "modern")) {
            std::cout << "    " << record.title << " (" << record.year << ")\n";
        }
    }

    std::vector<Record> sorted = records;
    std::sort(sorted.begin(), sorted.end(), [](const Record& left, const Record& right) {
        if (left.year != right.year) {
            return left.year < right.year;
        }
        return left.title < right.title;
    });

    std::cout << "  مرتب بر اساس سال:\n";
    for (const Record& record : sorted) {
        std::cout << "    " << record.year << " — " << record.title << "\n";
    }

    return 0;
}
