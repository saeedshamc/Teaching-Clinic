// تمرین ۱ — راه‌حل
// نکته: با optional، «تقسیم بر صفر» یک حالت عادی است، نه استثنا.
#include <iostream>
#include <optional>
#include <string>

std::optional<double> safeDivide(double a, double b) {
    if (b == 0.0) {
        return std::nullopt;
    }
    return a / b;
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
