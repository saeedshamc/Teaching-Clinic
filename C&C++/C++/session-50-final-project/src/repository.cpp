#include "repository.h"

#include <fstream>
#include <stdexcept>
#include <utility>

namespace library {

BookRepository::BookRepository(std::string filePath) : filePath_(std::move(filePath)) {}

std::vector<Book> BookRepository::load() const {
    std::ifstream input(filePath_);
    if (!input) {
        return {}; // اولین اجرا: فایل هنوز ساخته نشده است.
    }

    std::vector<Book> books;
    std::string line;
    int lineNumber = 0;
    while (std::getline(input, line)) {
        ++lineNumber;
        if (line.empty()) {
            continue;
        }
        try {
            books.push_back(Book::fromLine(line));
        } catch (const std::exception&) {
            throw std::runtime_error("خط " + std::to_string(lineNumber) + " فایل " + filePath_ +
                                     " خوانا نیست: " + line);
        }
    }
    return books;
}

bool BookRepository::save(const std::vector<Book>& books) const {
    std::ofstream output(filePath_, std::ios::trunc);
    if (!output) {
        return false;
    }
    for (const Book& book : books) {
        output << book.toLine() << '\n';
    }
    return static_cast<bool>(output);
}

const std::string& BookRepository::filePath() const noexcept {
    return filePath_;
}

} // namespace library
