// تمرین ۱ — پیدا کردن باگ با gdb
//
// این برنامه قرار است میانگین اعداد مثبت را حساب کند، ولی نتیجه اشتباه است.
// کرش نمی‌کند؛ فقط جواب غلط می‌دهد — دقیقاً همان حالتی که gdb برایش ساخته شده.
//
// کامپایل با اطلاعات دیباگ:
//   g++ -std=c++17 -g -O0 -Wall -Wextra -o exercise exercise_01.cpp
// شروع دیباگ:
//   gdb ./exercise
//   (gdb) break computeAverage
//   (gdb) run
//   (gdb) next
//   (gdb) print total
//   (gdb) print count
//   (gdb) watch count
//   (gdb) continue
//
// TODO ۱: با print مشخص کنید کدام متغیر مقدار درست نمی‌گیرد.
// TODO ۲: باگ را رفع کنید تا خروجی 30 شود.
#include <iostream>
#include <vector>

double computeAverage(const std::vector<int>& values) {
    int total = 0;
    int count = 0;

    for (std::size_t i = 0; i < values.size(); ++i) {
        if (values[i] > 0) {
            total += values[i];
            // TODO: اینجا شمارنده افزایش نمی‌یابد.
        }
    }

    return static_cast<double>(total) / static_cast<double>(count);
}

int main() {
    const std::vector<int> values{10, -5, 20, 30, -1, 60};
    std::cout << "  میانگین اعداد مثبت: " << computeAverage(values) << "\n";
    std::cout << "  انتظار: 30\n";
    return 0;
}
