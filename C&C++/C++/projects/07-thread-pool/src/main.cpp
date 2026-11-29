#include "thread_pool.h"

#include <chrono>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <iostream>
#include <vector>

namespace {

bool isPrime(std::uint64_t n) {
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    if (n % 3 == 0) return n == 3;
    for (std::uint64_t i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

}  // namespace

int main() {
    using namespace tp;
    using clock = std::chrono::steady_clock;

    const std::size_t threads = 4;
    ThreadPool pool(threads);
    std::cout << "نخ‌ها: " << pool.size() << "\n\n";

    // 1. مجموع مربعات 1..N به صورت موازی
    {
        const std::size_t N = 1'000'000;
        const std::size_t chunks = 8;
        const std::size_t chunkSize = N / chunks;
        std::vector<std::future<std::uint64_t>> futures;
        auto t0 = clock::now();
        for (std::size_t c = 0; c < chunks; ++c) {
            std::size_t lo = c * chunkSize + 1;
            std::size_t hi = (c + 1 == chunks) ? N : (c + 1) * chunkSize;
            futures.push_back(pool.submit([lo, hi]() {
                std::uint64_t s = 0;
                for (std::size_t i = lo; i <= hi; ++i) s += i * i;
                return s;
            }));
        }
        std::uint64_t total = 0;
        for (auto& f : futures) total += f.get();
        auto t1 = clock::now();
        std::cout << "=== مجموع مربعات ۱..۱,۰۰۰,۰۰۰ ===\n";
        std::cout << "  نتیجه: " << total << '\n';
        std::cout << "  زمان: "
                  << std::chrono::duration_cast<std::chrono::milliseconds>(t1 - t0).count()
                  << " ms\n\n";
    }

    // 2. شمارش اعداد اول تا M
    {
        const std::uint64_t M = 200'000;
        const std::size_t chunks = 8;
        const std::uint64_t chunkSize = M / chunks;
        std::vector<std::future<std::uint64_t>> futures;
        auto t0 = clock::now();
        for (std::size_t c = 0; c < chunks; ++c) {
            std::uint64_t lo = c * chunkSize;
            std::uint64_t hi = (c + 1 == chunks) ? M : (c + 1) * chunkSize;
            if (c == 0) lo = 2;
            futures.push_back(pool.submit([lo, hi]() {
                std::uint64_t cnt = 0;
                for (std::uint64_t n = lo; n < hi; ++n) {
                    if (isPrime(n)) ++cnt;
                }
                return cnt;
            }));
        }
        std::uint64_t total = 0;
        for (auto& f : futures) total += f.get();
        auto t1 = clock::now();
        std::cout << "=== شمارش اعداد اول تا ۲۰۰,۰۰۰ ===\n";
        std::cout << "  تعداد: " << total << '\n';
        std::cout << "  زمان: "
                  << std::chrono::duration_cast<std::chrono::milliseconds>(t1 - t0).count()
                  << " ms\n\n";
    }

    // 3. تبدیل موازی: sin(i) برای i in [0, N)
    {
        const std::size_t N = 200'000;
        const std::size_t chunks = 8;
        const std::size_t chunkSize = N / chunks;
        std::vector<std::future<double>> futures;
        auto t0 = clock::now();
        for (std::size_t c = 0; c < chunks; ++c) {
            std::size_t lo = c * chunkSize;
            std::size_t hi = (c + 1 == chunks) ? N : (c + 1) * chunkSize;
            futures.push_back(pool.submit([lo, hi]() {
                double s = 0.0;
                for (std::size_t i = lo; i < hi; ++i) s += std::sin(static_cast<double>(i));
                return s;
            }));
        }
        double total = 0.0;
        for (auto& f : futures) total += f.get();
        auto t1 = clock::now();
        std::cout << "=== مجموع sin(i) برای i in [0, 200000) ===\n";
        std::cout << "  نتیجه: " << total << '\n';
        std::cout << "  زمان: "
                  << std::chrono::duration_cast<std::chrono::milliseconds>(t1 - t0).count()
                  << " ms\n\n";
    }

    // 4. waitAll
    for (int i = 0; i < 5; ++i) {
        pool.submit([i]() {
            // no-op busy
            volatile int x = 0;
            for (int k = 0; k < 1000; ++k) x += k;
            (void)x;
        });
    }
    pool.waitAll();
    std::cout << "=== waitAll ===\n";
    std::cout << "  صف خالی شد (pending=0)\n\n";

    // 5. سنجش سرعت: شمارش اعداد اول تا ۲ میلیون، ترتیبی در برابر موازی
    {
        const std::uint64_t M = 2'000'000;
        const std::size_t chunks = 8;
        const std::uint64_t chunkSize = M / chunks;

        auto t0 = clock::now();
        std::uint64_t serial = 0;
        for (std::uint64_t n = 2; n < M; ++n) {
            if (isPrime(n)) ++serial;
        }
        auto t1 = clock::now();

        std::vector<std::future<std::uint64_t>> futures;
        auto t2 = clock::now();
        for (std::size_t c = 0; c < chunks; ++c) {
            std::uint64_t lo = c * chunkSize;
            std::uint64_t hi = (c + 1 == chunks) ? M : (c + 1) * chunkSize;
            if (c == 0) lo = 2;
            futures.push_back(pool.submit([lo, hi]() {
                std::uint64_t cnt = 0;
                for (std::uint64_t n = lo; n < hi; ++n) {
                    if (isPrime(n)) ++cnt;
                }
                return cnt;
            }));
        }
        std::uint64_t parallel = 0;
        for (auto& f : futures) parallel += f.get();
        auto t3 = clock::now();

        const auto serialMs =
            std::chrono::duration_cast<std::chrono::milliseconds>(t1 - t0).count();
        const auto parallelMs =
            std::chrono::duration_cast<std::chrono::milliseconds>(t3 - t2).count();
        std::cout << "=== سنجش سرعت (اعداد اول تا ۲,۰۰۰,۰۰۰، ۸ قطعه) ===\n";
        std::cout << "  ترتیبی: " << serial << " عدد اول در " << serialMs << " ms\n";
        std::cout << "  موازی:  " << parallel << " عدد اول در " << parallelMs << " ms\n";
        std::cout << "  تطابق نتیجه: " << (serial == parallel ? "بله" : "خیر") << '\n';
        if (parallelMs > 0) {
            std::cout << "  تسریع: " << (static_cast<double>(serialMs) / parallelMs)
                      << " برابر\n";
        }
        std::cout << '\n';
    }

    pool.shutdown();
    std::cout << "\n=== shutdown ===\n";
    std::cout << "  نخ‌ها بسته شدند\n";
    return 0;
}