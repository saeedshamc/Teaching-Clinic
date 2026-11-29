// book.h — واسط عمومی کتابخانه: فقط اعلان‌ها
#ifndef LIBRARY_BOOK_H
#define LIBRARY_BOOK_H

#include <string>

namespace library {

// سال جاری برنامه (C++17: متغیر inline، یک نمونه برای کل برنامه)
inline constexpr int kCurrentYear = 2026;

class Book {
public:
    Book(int id, std::string title, int year);

    int id() const;
    const std::string& title() const;
    int year() const;

    std::string describe() const;
    bool isOld() const;

private:
    int id_;
    std::string title_;
    int year_;
};

// تابع کوچک: تعریف inline در هدر مجاز است
inline int ageIn(int year) {
    return kCurrentYear - year;
}

}  // namespace library

#endif  // LIBRARY_BOOK_H
