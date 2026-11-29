// book.cpp — پیاده‌سازی اعضای Book
#include "book.h"

#include <utility>

namespace library {

Book::Book(int id, std::string title, int year)
    : id_(id), title_(std::move(title)), year_(year) {}

int Book::id() const {
    return id_;
}

const std::string& Book::title() const {
    return title_;
}

int Book::year() const {
    return year_;
}

std::string Book::describe() const {
    return std::to_string(id_) + " — " + title_ + " (" + std::to_string(year_) + ")";
}

bool Book::isOld() const {
    return year_ < 2000;
}

}  // namespace library
