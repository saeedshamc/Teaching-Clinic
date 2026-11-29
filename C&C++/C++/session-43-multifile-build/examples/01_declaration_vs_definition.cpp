// 01_declaration_vs_definition.cpp — اعلان در برابر تعریف و پیوند خارجی
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o decl_def examples/01_declaration_vs_definition.cpp

#include <iostream>

// اعلان (declaration): فقط می‌گوییم چنین تابعی وجود دارد
int add(int a, int b);

// تعریف (definition): پیکره را می‌نویسیم؛ حافظه/کد تولید می‌شود
int add(int a, int b) {
    return a + b;
}

// extern: «تعریف این متغیر جای دیگری است»
extern int registrySize;

// و اینجا تعریف واقعی
int registrySize = 3;

// تابعی که فقط در همین فایل دیده می‌شود (پیوند داخلی)
static int hidden(int value) {
    return value * 10;
}

namespace math {
    // اعلان در namespace، تعریف بیرون از آن
    int cube(int value);
}

int math::cube(int value) {
    return value * value * value;
}

int main() {
    std::cout << "--- اعلان و تعریف ---\n";
    std::cout << "  add(2, 3) = " << add(2, 3) << "\n";
    std::cout << "  math::cube(3) = " << math::cube(3) << "\n";

    std::cout << "--- extern ---\n";
    std::cout << "  registrySize = " << registrySize << "\n";
    registrySize = 5;
    std::cout << "  بعد از تغییر = " << registrySize << "\n";

    std::cout << "--- پیوند داخلی ---\n";
    std::cout << "  hidden(4) = " << hidden(4) << "\n";

    std::cout << "--- قاعده ---\n";
    std::cout << "  اعلان چند بار مجاز است، تعریف فقط یک بار در کل برنامه.\n";
    return 0;
}
