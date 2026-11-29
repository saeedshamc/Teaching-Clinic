// تمرین ۱ — راه‌حل
// باگ: شمارندهٔ count هرگز افزایش نمی‌یافت، پس تقسیم بر صفر می‌شد.
// نکتهٔ gdb: دستور `watch count` بعد از هر تغییر مقدار توقف می‌کند؛
// وقتی هیچ‌وقت توقف نکرد، معلوم می‌شود این متغیر اصلاً تغییر نمی‌کند.
#include <iostream>
#include <vector>

double computeAverage(const std::vector<int>& values) {
    int total = 0;
    int count = 0;

    for (std::size_t i = 0; i < values.size(); ++i) {
        if (values[i] > 0) {
            total += values[i];
            ++count; // رفع باگ
        }
    }

    if (count == 0) {
        return 0.0; // محافظت در برابر تقسیم بر صفر
    }
    return static_cast<double>(total) / static_cast<double>(count);
}

int main() {
    const std::vector<int> values{10, -5, 20, 30, -1, 60};
    std::cout << "  میانگین اعداد مثبت: " << computeAverage(values) << "\n";
    std::cout << "  انتظار: 30\n";
    return 0;
}
