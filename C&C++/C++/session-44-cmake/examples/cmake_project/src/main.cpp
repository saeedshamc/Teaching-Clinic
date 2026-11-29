// main.cpp — برنامهٔ پروژهٔ CMake
#include "book.h"
#include "stats.h"

#include <iostream>
#include <vector>

int main() {
    const std::vector<catalog::Book> books{
        catalog::Book{1, "C++ Primer", 2013},
        catalog::Book{2, "Effective Modern C++", 2014},
    };

    std::cout << "--- کتاب‌ها ---\n";
    std::vector<int> years;
    for (const catalog::Book& book : books) {
        std::cout << "  " << book.describe() << "\n";
        years.push_back(book.year());
    }

    std::cout << "--- آمار ---\n";
    std::cout << "  میانگین سال‌ها: " << stats::mean(years) << "\n";
    std::cout << "  جدیدترین سال: " << stats::newest(years) << "\n";
    return 0;
}
