// جلسهٔ ۴۹ — std::chrono
// اندازه‌گیری زمان با ساعت یکنوا (steady_clock) و تبدیل واحدها.
#include <chrono>
#include <iostream>
#include <numeric>
#include <thread>
#include <vector>

namespace {

using Clock = std::chrono::steady_clock;

long long busySum(const std::vector<int>& values) {
    return std::accumulate(values.begin(), values.end(), 0LL);
}

} // namespace

int main() {
    std::vector<int> values(200000);
    std::iota(values.begin(), values.end(), 1);

    const Clock::time_point start = Clock::now();
    const long long sum = busySum(values);
    const Clock::time_point end = Clock::now();

    const auto microseconds = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    const std::chrono::duration<double, std::milli> milliseconds = end - start;

    std::cout << "  جمع: " << sum << "\n";
    std::cout << "  زمان جمع‌کردن: " << microseconds.count() << " میکروثانیه\n";
    std::cout << "  همان زمان: " << milliseconds.count() << " میلی‌ثانیه\n";

    // خواب عمدی: حداقل ۵۰ میلی‌ثانیه طول می‌کشد.
    const Clock::time_point sleepStart = Clock::now();
    std::this_thread::sleep_for(std::chrono::milliseconds(50));
    const Clock::time_point sleepEnd = Clock::now();

    const auto slept = std::chrono::duration_cast<std::chrono::milliseconds>(sleepEnd - sleepStart);
    std::cout << "  خواب: " << slept.count() << " میلی‌ثانیه (بیشتر یا مساوی 50)\n";

    // زمان‌بندی با واحدهای استاندارد
    const std::chrono::seconds oneMinute(60);
    const std::chrono::milliseconds asMillis = oneMinute;
    std::cout << "  1 دقیقه = " << asMillis.count() << " میلی‌ثانیه\n";

    return 0;
}
