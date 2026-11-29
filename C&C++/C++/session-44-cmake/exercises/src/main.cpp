// main.cpp — برنامهٔ تمرین
#include "mathlib.h"

#include <iostream>

int main() {
    std::cout << "--- mathlib ---\n";
    std::cout << "  factorial(5) = " << mathlib::factorial(5) << "\n";
    std::cout << "  isPrime(97)  = " << (mathlib::isPrime(97) ? "بله" : "خیر") << "\n";
    std::cout << "  isPrime(91)  = " << (mathlib::isPrime(91) ? "بله" : "خیر") << "\n";
    std::cout << "  gcd(48, 18)  = " << mathlib::gcd(48, 18) << "\n";
    return 0;
}
