// تمرین ۱ — بازنویسی کد قدیمی با سبک مدرن
//
// این فایل کار می‌کند، ولی با سبک C++98 نوشته شده است.
// TODO ۱: حلقهٔ map را با structured binding بازنویسی کنید
//         (به‌جای it->first و it->second).
// TODO ۲: تابع countVowels را با std::string_view بنویسید تا کپی رشته نگیرد.
// TODO ۳: از auto برای تکرارگر استفاده کنید.
#include <cstddef>
#include <iostream>
#include <map>
#include <string>
#include <vector>

namespace {

int countVowels(const std::string& text) { // TODO ۲: string_view
    int count = 0;
    for (std::size_t i = 0; i < text.size(); ++i) {
        const char ch = text[i];
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            ++count;
        }
    }
    return count;
}

} // namespace

int main() {
    const std::map<std::string, int> scores{{"سارا", 18}, {"مهدی", 15}, {"رضا", 20}};

    // TODO ۱ و ۳
    for (std::map<std::string, int>::const_iterator it = scores.begin(); it != scores.end(); ++it) {
        std::cout << "  " << it->first << ": " << it->second << "\n";
    }

    const std::string word = "modern cpp";
    std::cout << "  تعداد واکه در \"" << word << "\": " << countVowels(word) << "\n";
    return 0;
}
