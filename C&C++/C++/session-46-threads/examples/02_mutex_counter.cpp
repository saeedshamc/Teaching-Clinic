// جلسهٔ ۴۶ — data race و راه‌حل با mutex و atomic
// سه شمارنده داریم: بدون محافظت، با mutex، با atomic.
// عدد شمارندهٔ اول هر اجرا فرق می‌کند؛ همین نشانهٔ data race است.
#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

namespace {

constexpr int kThreads = 4;
constexpr int kIncrements = 100000;

int counterUnsafe = 0;
int counterMutex = 0;
std::atomic<int> counterAtomic{0};
std::mutex counterMutexLock;

void incrementUnsafe() {
    for (int i = 0; i < kIncrements; ++i) {
        ++counterUnsafe; // خواندن، افزایش، نوشتن؛ بدون محافظت
    }
}

void incrementWithMutex() {
    for (int i = 0; i < kIncrements; ++i) {
        std::lock_guard<std::mutex> lock(counterMutexLock);
        ++counterMutex;
    }
}

void incrementAtomic() {
    for (int i = 0; i < kIncrements; ++i) {
        ++counterAtomic; // افزایش اتمی، بدون قفل دستی
    }
}

// اجرای یک تابع در kThreads نخ، با join کامل.
template <typename Job>
void runInThreads(Job job) {
    std::vector<std::thread> workers;
    for (int i = 0; i < kThreads; ++i) {
        workers.emplace_back(job);
    }
    for (std::thread& worker : workers) {
        worker.join();
    }
}

} // namespace

int main() {
    const int expected = kThreads * kIncrements;

    runInThreads(incrementUnsafe);
    runInThreads(incrementWithMutex);
    runInThreads(incrementAtomic);

    std::cout << "  انتظار: " << expected << "\n";
    std::cout << "  بدون محافظت : " << counterUnsafe << "  <-- data race\n";
    std::cout << "  با mutex    : " << counterMutex << "\n";
    std::cout << "  با atomic   : " << counterAtomic.load() << "\n";
    return 0;
}
