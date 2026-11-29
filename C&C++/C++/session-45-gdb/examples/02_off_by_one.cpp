// جلسهٔ ۴۵ — باگ off-by-one که با breakpoint و watch پیدا می‌شود
// برنامه هیچ خطایی نمی‌دهد؛ فقط جوابش غلط است. همین‌جا gdb لازم می‌شود.
#include <iostream>
#include <vector>

namespace {

// نسخهٔ درست: همهٔ عناصر را جمع می‌کند.
int sumAll(const std::vector<int>& values) {
    int total = 0;
    for (std::size_t i = 0; i < values.size(); ++i) {
        total += values[i];
    }
    return total;
}

// نسخهٔ باگ‌دار: شرط حلقه یکی کم است، پس آخرین عنصر جا می‌افتد.
int sumBuggy(const std::vector<int>& values) {
    int total = 0;
    for (std::size_t i = 0; i < values.size() - 1; ++i) {
        total += values[i];
    }
    return total;
}

} // namespace

int main() {
    const std::vector<int> scores{10, 20, 30, 40};

    const int good = sumAll(scores);
    const int bad = sumBuggy(scores);

    std::cout << "  تعداد نمره‌ها: " << scores.size() << "\n";
    std::cout << "  sumAll   = " << good << "  (انتظار: 100)\n";
    std::cout << "  sumBuggy = " << bad << "  (انتظار: 100)\n";
    std::cout << "  میانگین درست: "
              << static_cast<double>(good) / static_cast<double>(scores.size()) << "\n";
    std::cout << "  میانگین باگ‌دار: "
              << static_cast<double>(bad) / static_cast<double>(scores.size()) << "\n";
    return 0;
}
