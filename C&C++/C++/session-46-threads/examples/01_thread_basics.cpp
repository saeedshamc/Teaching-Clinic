// جلسهٔ ۴۶ — ساخت نخ، join و شناسهٔ نخ
// کامپایل: g++ -std=c++17 -Wall -Wextra -pthread 01_thread_basics.cpp
#include <iostream>
#include <thread>
#include <vector>

namespace {

// کاری شبیه‌سازی‌شده تا معلوم شود نخ واقعاً روی هستهٔ دیگری اجرا می‌شود.
void work(int id, int steps) {
    long long accumulator = 0;
    for (int i = 0; i < steps * 100000; ++i) {
        accumulator += i;
    }
    std::cout << "  نخ " << id << " تمام شد | شناسه: " << std::this_thread::get_id()
              << " | جمع: " << accumulator << "\n";
}

} // namespace

int main() {
    std::cout << "  نخ اصلی | شناسه: " << std::this_thread::get_id() << "\n";
    std::cout << "  هسته‌های پیشنهادی: " << std::thread::hardware_concurrency() << "\n";

    // دو نخ مستقل؛ join یعنی «صبر کن تا تمام شود».
    std::thread first(work, 1, 2);
    std::thread second(work, 2, 1);

    first.join();
    second.join();

    // گروهی از نخ‌ها در vector؛ همیشه همه را join کنید.
    std::vector<std::thread> pool;
    for (int i = 0; i < 3; ++i) {
        pool.emplace_back(work, 100 + i, 1);
    }
    for (std::thread& worker : pool) {
        worker.join();
    }

    std::cout << "  همهٔ نخ‌ها join شدند\n";
    return 0;
}
