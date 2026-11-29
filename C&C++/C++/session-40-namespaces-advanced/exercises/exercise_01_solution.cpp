// exercise_01_solution.cpp — راه‌حل تمرین ۱: جداسازی دو ماژول هم‌نام
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o modules exercises/exercise_01_solution.cpp

#include <iostream>
#include <string>

namespace billing {
    std::string format(int amount) {
        return "مبلغ: " + std::to_string(amount) + " تومان";
    }
}

namespace shipping {
    std::string format(int amount) {
        return "هزینهٔ ارسال: " + std::to_string(amount) + " تومان";
    }
}

int main() {
    std::cout << "--- با نام کامل ---\n";
    std::cout << "  billing::format : " << billing::format(1250) << "\n";
    std::cout << "  shipping::format: " << shipping::format(1250) << "\n";

    std::cout << "--- با using محدود ---\n";
    {
        using billing::format;      // فقط یک نام، فقط همین بلوک
        std::cout << "  فقط billing: " << format(900) << "\n";
    }

    std::cout << "  بعد از بلوک، format دیگر بدون نام کامل در دسترس نیست.\n";
    return 0;
}
