#include "book.h"

#include <stdexcept>
#include <utility>
#include <vector>

namespace library {

namespace {

constexpr int kMinYear = 1000;
constexpr int kMaxYear = 2100;

} // namespace

Book::Book(int id, std::string title, std::string author, int year)
    : id_(id), title_(std::move(title)), author_(std::move(author)), year_(year) {
    if (id_ <= 0) {
        throw std::invalid_argument("شناسهٔ کتاب باید مثبت باشد");
    }
    if (title_.empty()) {
        throw std::invalid_argument("عنوان کتاب نمی‌تواند خالی باشد");
    }
    if (author_.empty()) {
        throw std::invalid_argument("نام نویسنده نمی‌تواند خالی باشد");
    }
    if (year_ < kMinYear || year_ > kMaxYear) {
        throw std::invalid_argument("سال انتشار خارج از بازهٔ معتبر است");
    }
    if (title_.find('|') != std::string::npos || author_.find('|') != std::string::npos) {
        throw std::invalid_argument("عنوان و نویسنده نباید کاراکتر | داشته باشند");
    }
}

int Book::id() const noexcept {
    return id_;
}

const std::string& Book::title() const noexcept {
    return title_;
}

const std::string& Book::author() const noexcept {
    return author_;
}

int Book::year() const noexcept {
    return year_;
}

bool Book::isAvailable() const noexcept {
    return available_;
}

void Book::borrow() {
    if (!available_) {
        throw std::logic_error("این کتاب قبلاً امانت داده شده است");
    }
    available_ = false;
}

void Book::giveBack() {
    if (available_) {
        throw std::logic_error("این کتاب در کتابخانه است");
    }
    available_ = true;
}

std::string Book::toLine() const {
    return std::to_string(id_) + "|" + title_ + "|" + author_ + "|" + std::to_string(year_) +
           "|" + (available_ ? "1" : "0");
}

Book Book::fromLine(const std::string& line) {
    std::vector<std::string> parts;
    std::size_t start = 0;
    while (true) {
        const std::size_t separator = line.find('|', start);
        if (separator == std::string::npos) {
            parts.push_back(line.substr(start));
            break;
        }
        parts.push_back(line.substr(start, separator - start));
        start = separator + 1;
    }

    if (parts.size() != 5) {
        throw std::invalid_argument("خط نامعتبر در فایل داده: " + line);
    }

    Book book(std::stoi(parts[0]), parts[1], parts[2], std::stoi(parts[3]));
    book.available_ = (parts[4] == "1");
    return book;
}

} // namespace library
