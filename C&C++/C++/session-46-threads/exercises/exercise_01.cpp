// تمرین ۱ — شمارندهٔ امن
//
// چهار نخ هر کدام ۵۰٬۰۰۰ بار شمارنده را افزایش می‌دهند.
// برنامه الان عددی کمتر از ۲۰۰٬۰۰۰ چاپ می‌کند، چون شمارنده محافظت نشده است.
//
// TODO ۱: با std::mutex و std::lock_guard شمارنده را امن کنید
//         (سرجمع‌ها با std::atomic هم قابل قبول است).
// TODO ۲: بعد از رفع، خروجی باید دقیقاً 200000 باشد.
//
// کامپایل: g++ -std=c++17 -Wall -Wextra -pthread -o exercise exercise_01.cpp
#include <iostream>
#include <thread>
#include <vector>

namespace {

constexpr int kThreads = 4;
constexpr int kIncrements = 50000;

int total = 0; // TODO: این متغیر نیاز به محافظت دارد.

void addWork() {
    for (int i = 0; i < kIncrements; ++i) {
        ++total;
    }
}

} // namespace

int main() {
    std::vector<std::thread> workers;
    for (int i = 0; i < kThreads; ++i) {
        workers.emplace_back(addWork);
    }
    for (std::thread& worker : workers) {
        worker.join();
    }

    std::cout << "  شمارش: " << total << "\n";
    std::cout << "  انتظار: " << kThreads * kIncrements << "\n";
    return 0;
}
