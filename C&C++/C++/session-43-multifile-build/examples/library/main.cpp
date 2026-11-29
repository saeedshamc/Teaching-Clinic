// main.cpp — نقطهٔ ورود پروژهٔ چندفایلی
#include "book.h"

#include <iostream>
#include <vector>

int main() {
    const std::vector<library::Book> books{
        library::Book{1, "C++ Primer", 2013},
        library::Book{2, "The C++ Programming Language", 1985},
    };

    std::cout << "--- کتابخانه ---\n";
    for (const library::Book& book : books) {
        std::cout << "  " << book.describe()
                  << "، قدیمی: " << (book.isOld() ? "بله" : "خیر") << "\n";
    }

    std::cout << "--- تابع inline در هدر ---\n";
    std::cout << "  عمر کتاب اول تا " << library::kCurrentYear << ": "
              << library::ageIn(books[0].year()) << " سال\n";

    std::cout << "--- متغیر inline در هدر ---\n";
    std::cout << "  kCurrentYear = " << library::kCurrentYear << "\n";
    return 0;
}
