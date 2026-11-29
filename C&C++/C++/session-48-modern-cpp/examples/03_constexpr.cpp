// جلسهٔ ۴۸ — constexpr و if constexpr
// محاسبه در زمان کامپایل، و انتخاب شاخهٔ کد بدون ساخت شاخهٔ غیرمعتبر.
#include <array>
#include <iostream>
#include <string>
#include <type_traits>

namespace {

constexpr int factorial(int n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

constexpr int square(int n) {
    return n * n;
}

// اگر این شرط برقرار نباشد، کامپایل شکست می‌خورد.
static_assert(factorial(5) == 120, "factorial(5) باید 120 باشد");
static_assert(square(7) == 49, "square(7) باید 49 باشد");

template <typename T>
std::string describe(const T& value) {
    if constexpr (std::is_integral_v<T>) {
        return "عدد صحیح: " + std::to_string(value);
    } else if constexpr (std::is_floating_point_v<T>) {
        return "عدد اعشاری: " + std::to_string(value);
    } else {
        return "متن: " + std::string(value);
    }
}

} // namespace

int main() {
    // نتیجه در زمان کامپایل ثابت است.
    constexpr int fact = factorial(6);
    std::cout << "  factorial(6) = " << fact << "\n";
    std::cout << "  square(12)   = " << square(12) << "\n";

    constexpr std::array<int, 4> squares{square(1), square(2), square(3), square(4)};
    std::cout << "  مربع‌ها:";
    for (int value : squares) {
        std::cout << " " << value;
    }
    std::cout << "\n";

    std::cout << "  " << describe(42) << "\n";
    std::cout << "  " << describe(2.5) << "\n";
    std::cout << "  " << describe("سلام") << "\n";

    return 0;
}
