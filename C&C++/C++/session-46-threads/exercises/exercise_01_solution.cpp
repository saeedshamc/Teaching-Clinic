// تمرین ۱ — راه‌حل با mutex
// نکته: اگر فقط ++total را داخل lock بگذارید کافی است؛ کل حلقه را قفل نکنید،
// وگرنه نخ‌ها یکی‌یکی اجرا می‌شوند و موازی‌بودن از بین می‌رود.
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

namespace {

constexpr int kThreads = 4;
constexpr int kIncrements = 50000;

int total = 0;
std::mutex totalMutex;

void addWork() {
    for (int i = 0; i < kIncrements; ++i) {
        std::lock_guard<std::mutex> lock(totalMutex);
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
