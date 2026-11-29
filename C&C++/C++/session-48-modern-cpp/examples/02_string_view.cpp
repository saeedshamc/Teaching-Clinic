// جلسهٔ ۴۸ — std::string_view
// نمایش رشته بدون کپی؛ مناسب پارامتر ورودی، نه برای نگهداری طولانی‌مدت.
#include <cstddef>
#include <iostream>
#include <string>
#include <string_view>

namespace {

// ورودی به‌صورت string_view: نه کپی، نه تخصیص حافظه.
std::size_t countWords(std::string_view text) {
    std::size_t words = 0;
    bool inWord = false;
    for (char ch : text) {
        if (ch == ' ') {
            inWord = false;
        } else if (!inWord) {
            inWord = true;
            ++words;
        }
    }
    return words;
}

std::string_view firstWord(std::string_view text) {
    const std::size_t space = text.find(' ');
    if (space == std::string_view::npos) {
        return text;
    }
    return text.substr(0, space);
}

// حذف پیشوند بدون ساختن رشتهٔ جدید
std::string_view stripPrefix(std::string_view text, std::string_view prefix) {
    if (text.substr(0, prefix.size()) == prefix) {
        return text.substr(prefix.size());
    }
    return text;
}

} // namespace

int main() {
    const std::string sentence = "C++ modern programming with string_view";

    std::cout << "  جمله: " << sentence << "\n";
    std::cout << "  تعداد کلمه: " << countWords(sentence) << "\n";
    std::cout << "  کلمهٔ اول: " << firstWord(sentence) << "\n";

    const std::string_view view(sentence);
    std::cout << "  طول view: " << view.size() << " (بدون کپی)\n";

    const std::string_view withoutPrefix = stripPrefix("clinic:patient:42", "clinic:");
    std::cout << "  بعد از حذف پیشوند: " << withoutPrefix << "\n";

    // string_view مالک حافظه نیست؛ این کار خطاست:
    // std::string_view dangling = std::string("موقت");  // اشاره به حافظهٔ آزادشده

    return 0;
}
