// book.h — مدل کتاب برای پروژهٔ CMake
#ifndef INVENTORY_BOOK_H
#define INVENTORY_BOOK_H

#include <string>

namespace catalog {

class Book {
public:
    Book(int id, std::string title, int year);

    int id() const;
    const std::string& title() const;
    int year() const;

    std::string describe() const;

private:
    int id_;
    std::string title_;
    int year_;
};

}  // namespace catalog

#endif  // INVENTORY_BOOK_H
