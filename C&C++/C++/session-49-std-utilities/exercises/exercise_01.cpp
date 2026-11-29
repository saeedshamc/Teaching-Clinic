// تمرین ۱ — تقسیم امن با std::optional
//
// تابع safeDivide باید در صورت تقسیم بر صفر nullopt برگرداند.
// الان مقدار inf برمی‌گرداند و برنامه عدد بی‌معنی چاپ می‌کند.
//
// TODO ۱: در safeDivide شرط b == 0 را بررسی کنید و nullopt برگردانید.
// TODO ۲: در main نتیجه را با if بررسی کنید، نه با مقدار جادویی.
//
// کامپایل: g++ -std=c++17 -Wall -Wextra -o exercise exercise_01.cpp
#include <iostream>
#include <optional>

std::optional<double> safeDivide(double a, double b) {
    return a / b; // TODO ۱
}

int main() {
    const struct {
        double a;
        double b;
    } cases[] = {{10.0, 2.0}, {7.0, 0.0}, {-9.0, 3.0}};

    for (const auto& item : cases) {
        const std::optional<double> result = safeDivide(item.a, item.b);
        std::cout << "  " << item.a << " / " << item.b << " = "
                  << (result ? std::to_string(*result) : std::string("تقسیم بر صفر")) << "\n";
    }

    return 0;
}
