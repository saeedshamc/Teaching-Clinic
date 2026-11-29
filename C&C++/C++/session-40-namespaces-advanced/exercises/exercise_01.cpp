// exercise_01.cpp — تمرین ۱: جداسازی دو ماژول هم‌نام
//
// دو ماژول داریم که هر دو تابعی به نام format دارند ولی خروجی متفاوتی می‌دهند:
//   billing::format(amount)  →  "مبلغ: 1250 تومان"
//   shipping::format(amount) →  "هزینهٔ ارسال: 1250 تومان"
//
// TODO:
//   ۱. هر تابع را داخل namespace مخصوص خودش بگذارید.
//   ۲. تابع چاپ را طوری بنویسید که هیچ‌کدام با using namespace وارد نشوند.
//   ۳. در main هر دو را صدا بزنید و خروجی زیر را بگیرید.
//
// نمونهٔ انتظاری:
//   --- با نام کامل ---
//     billing::format : مبلغ: 1250 تومان
//     shipping::format: هزینهٔ ارسال: 1250 تومان
//   --- با using محدود ---
//     فقط billing: مبلغ: 900 تومان
//
// راهنما:
//   در بلوک دوم از using billing::format; استفاده کنید، نه using namespace billing;
//   توضیح دهید چرا using namespace در سطح فایل خطرناک است (پاسخ در README).

#include <iostream>
#include <string>

// TODO: namespace billing و namespace shipping را بسازید

std::string format(int amount) {        // این نسخهٔ بدون namespace تداخل می‌سازد
    return std::to_string(amount);
}

int main() {
    // TODO: چاپ خروجی با نام کامل و بعد با using محدود

    return 0;
}
