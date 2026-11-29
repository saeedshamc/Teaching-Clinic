// جلسهٔ ۴۵ — اطلاعات دیباگ و assert
// چرا باید با -g کامپایل کنیم و assert در دو حالت Debug/Release چه می‌کند.
#include <cassert>
#include <iostream>

namespace {

constexpr int kMaxAttempts = 3;

// قرارداد این تابع: total هرگز صفر نیست.
// assert همین قرارداد را در حالت Debug بررسی می‌کند.
double progress(int done, int total) {
    assert(total > 0 && "total باید بزرگ‌تر از صفر باشد");
    return (100.0 * done) / total;
}

int attemptsLeft(int used) {
    const int left = kMaxAttempts - used;
    assert(left >= 0 && "تعداد تلاش‌ها از سقف گذشته است");
    return left;
}

} // namespace

int main() {
#if defined(NDEBUG)
    std::cout << "  حالت ساخت: Release (NDEBUG تعریف شده، assert حذف می‌شود)\n";
#else
    std::cout << "  حالت ساخت: Debug (assert فعال است)\n";
#endif

#if defined(__OPTIMIZE__)
    std::cout << "  بهینه‌سازی روشن است (__OPTIMIZE__)\n";
#else
    std::cout << "  بهینه‌سازی خاموش است (__OPTIMIZE__ تعریف نشده)\n";
#endif

    std::cout << "  progress(45, 60) = " << progress(45, 60) << "\n";
    std::cout << "  attemptsLeft(2)  = " << attemptsLeft(2) << "\n";
    std::cout << "  assert(total > 0) رد نشد\n";
    return 0;
}
