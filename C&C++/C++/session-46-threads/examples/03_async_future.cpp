// جلسهٔ ۴۶ — std::async، std::future و جمع موازی
// کامپایل: g++ -std=c++17 -Wall -Wextra -pthread 03_async_future.cpp
#include <chrono>
#include <future>
#include <iostream>
#include <numeric>
#include <vector>

namespace {

// جمع بازه‌ای از اعداد؛ همان کاری که هر نخ انجام می‌دهد.
long long sumRange(const std::vector<int>& values, std::size_t begin, std::size_t end) {
    long long total = 0;
    for (std::size_t i = begin; i < end; ++i) {
        total += values[i];
    }
    return total;
}

} // namespace

int main() {
    std::vector<int> values(1000000);
    std::iota(values.begin(), values.end(), 1);

    const auto start = std::chrono::steady_clock::now();

    // دو نیمهٔ داده، دو task مستقل.
    auto firstHalf = std::async(std::launch::async, sumRange, std::cref(values), 0,
                                values.size() / 2);
    auto secondHalf = std::async(std::launch::async, sumRange, std::cref(values),
                                 values.size() / 2, values.size());

    // get() هم صبر می‌کند و هم نتیجه را برمی‌گرداند.
    const long long sum = firstHalf.get() + secondHalf.get();

    const auto end = std::chrono::steady_clock::now();
    const auto elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(end - start);

    const long long sequential = std::accumulate(values.begin(), values.end(), 0LL);

    std::cout << "  جمع موازی : " << sum << "\n";
    std::cout << "  جمع ترتیبی: " << sequential << "\n";
    std::cout << "  برابر است: " << (sum == sequential ? "بله" : "خیر") << "\n";
    std::cout << "  زمان: " << elapsed.count() << " میلی‌ثانیه\n";
    return 0;
}
