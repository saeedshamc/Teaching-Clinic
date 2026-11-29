// 02_inline_and_static.cpp — inline، static محلی و متغیرهای هدر
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o inline_static examples/02_inline_and_static.cpp

#include <iostream>

// inline: اجازه می‌دهد تعریف در هدر باشد و در چند فایل ترجمه تکرار شود
// (لینکر همه را یکی می‌کند)
inline int square(int value) {
    return value * value;
}

// static محلی: یک نسخه برای همهٔ فراخوانی‌ها، ولی فقط در همین تابع دیده می‌شود
int nextCall() {
    static int calls = 0;
    return ++calls;
}

// C++17: متغیر inline — یک نمونهٔ مشترک در کل برنامه، حتی اگر در هدر باشد
inline constexpr int kVersion = 3;

// constexpr بدون inline در هدر: هر فایل ترجمه نسخهٔ خودش را می‌گیرد
constexpr int kLocalLimit = 5;

struct Config {
    // عضو static constexpr در کلاس به‌طور ضمنی inline است (C++17)
    static constexpr int kRetries = 2;
};

int main() {
    std::cout << "--- inline function ---\n";
    std::cout << "  square(7) = " << square(7) << "\n";

    std::cout << "--- static محلی ---\n";
    for (int i = 0; i < 3; ++i) {
        std::cout << "  فراخوانی " << nextCall() << "\n";
    }

    std::cout << "--- متغیر هدر ---\n";
    std::cout << "  kVersion (inline constexpr) = " << kVersion << "\n";
    std::cout << "  kLocalLimit (constexpr) = " << kLocalLimit << "\n";
    std::cout << "  Config::kRetries = " << Config::kRetries << "\n";
    return 0;
}
