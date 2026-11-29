// تمرین ۱ — راه‌حل
// تفاوت‌ها: structured binding، auto، string_view و حلقهٔ range-based.
#include <cstddef>
#include <iostream>
#include <map>
#include <string>
#include <string_view>

namespace {

int countVowels(std::string_view text) {
    int count = 0;
    for (char ch : text) {
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            ++count;
        }
    }
    return count;
}

} // namespace

int main() {
    const std::map<std::string, int> scores{{"سارا", 18}, {"مهدی", 15}, {"رضا", 20}};

    for (const auto& [name, score] : scores) {
        std::cout << "  " << name << ": " << score << "\n";
    }

    const std::string word = "modern cpp";
    std::cout << "  تعداد واکه در \"" << word << "\": " << countVowels(word) << "\n";
    return 0;
}
