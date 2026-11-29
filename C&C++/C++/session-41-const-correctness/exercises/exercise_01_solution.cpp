// exercise_01_solution.cpp — راه‌حل تمرین ۱: کلاس فقط‌خواندنی
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o temperature exercises/exercise_01_solution.cpp

#include <iostream>

class Temperature {
public:
    explicit Temperature(double celsius)
        : celsius_(celsius) {}

    double celsius() const {
        return celsius_;
    }

    double fahrenheit() const {
        return celsius_ * 9.0 / 5.0 + 32.0;
    }

    bool isValid() const {
        return celsius_ >= -273.15 && celsius_ <= 1000.0;
    }

private:
    double celsius_;
};

void print(const Temperature& temperature) {
    std::cout << "  سلسیوس: " << temperature.celsius() << "\n";
    std::cout << "  معتبر: " << (temperature.isValid() ? "بله" : "خیر") << "\n";
}

int main() {
    std::cout << "--- شیء const ---\n";
    const Temperature warm(25.0);
    print(warm);
    std::cout << "  فارنهایت: " << warm.fahrenheit() << "\n";

    std::cout << "--- مقدار نامعتبر ---\n";
    const Temperature cold(-300.0);
    print(cold);

    std::cout << "--- مقدار مرزی ---\n";
    const Temperature absoluteZero(-273.15);
    print(absoluteZero);
    return 0;
}
