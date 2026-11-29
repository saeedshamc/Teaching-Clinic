// exercise_01.cpp — تمرین ۱: کلاس فقط‌خواندنی
//
// کلاس Temperature را کامل کنید:
//   - سازنده مقدار را می‌گیرد و در celsius_ ذخیره می‌کند
//   - celsius() const  → مقدار سلسیوس
//   - fahrenheit() const  → مقدار فارنهایت (c * 9 / 5 + 32)
//   - isValid() const  → آیا مقدار در بازهٔ -273.15 تا 1000 است؟
//
// TODO: همهٔ متدهای خواندنی را const کنید و در main یک شیء const بسازید.
//
// نمونهٔ انتظاری:
//   --- شیء const ---
//     سلسیوس: 25
//     فارنهایت: 77
//     معتبر: بله
//   --- مقدار نامعتبر ---
//     سلسیوس: -300
//     معتبر: خیر
//
// راهنما:
//   اگر متدی را const نکنید، کامپایلر اجازهٔ صدا زدنش روی شیء const را نمی‌دهد
//   و خطای «passing 'const Temperature' as 'this' argument discards qualifiers» می‌گیرید.

#include <iostream>

class Temperature {
public:
    explicit Temperature(double celsius)
        : celsius_(celsius) {}

    // TODO: double celsius() ...
    // TODO: double fahrenheit() ...
    // TODO: bool isValid() ...

private:
    double celsius_;
};

int main() {
    const Temperature warm(25.0);
    // TODO: چاپ سلسیوس، فارنهایت و اعتبار

    const Temperature cold(-300.0);
    // TODO: چاپ سلسیوس و اعتبار

    return 0;
}
