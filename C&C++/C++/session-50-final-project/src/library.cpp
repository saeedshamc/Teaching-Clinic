#include "library.h"

#include <algorithm>
#include <cctype>
#include <stdexcept>
#include <utility>

namespace library {

namespace {

// جستجوی جزئی، بی‌حساس به بزرگی/کوچکی حروف ASCII.
bool containsIgnoreCase(const std::string& text, const std::string& query) {
    const auto lower = [](unsigned char ch) { return static_cast<char>(std::tolower(ch)); };

    std::string haystack = text;
    std::string needle = query;
    std::transform(haystack.begin(), haystack.end(), haystack.begin(), lower);
    std::transform(needle.begin(), needle.end(), needle.begin(), lower);
    return haystack.find(needle) != std::string::npos;
}

} // namespace

Library::Library(std::vector<Book> books) : books_(std::move(books)) {
    for (const Book& book : books_) {
        nextId_ = std::max(nextId_, book.id() + 1);
    }
}

int Library::addBook(const std::string& title, const std::string& author, int year) {
    Book book(nextId_, title, author, year);
    books_.push_back(std::move(book));
    return nextId_++;
}

bool Library::removeBook(int id) {
    const auto it = std::remove_if(books_.begin(), books_.end(),
                                   [id](const Book& book) { return book.id() == id; });
    if (it == books_.end()) {
        return false;
    }
    books_.erase(it, books_.end());
    return true;
}

const Book* Library::findById(int id) const {
    for (const Book& book : books_) {
        if (book.id() == id) {
            return &book;
        }
    }
    return nullptr;
}

std::vector<Book> Library::findByTitle(const std::string& query) const {
    std::vector<Book> result;
    if (query.empty()) {
        return result;
    }
    for (const Book& book : books_) {
        if (containsIgnoreCase(book.title(), query)) {
            result.push_back(book);
        }
    }
    return result;
}

std::vector<Book> Library::all() const {
    return books_;
}

std::vector<Book> Library::sortedByYear() const {
    std::vector<Book> sorted = books_;
    std::sort(sorted.begin(), sorted.end(), [](const Book& left, const Book& right) {
        if (left.year() != right.year()) {
            return left.year() < right.year();
        }
        return left.title() < right.title();
    });
    return sorted;
}

bool Library::lend(int id) {
    Book* book = mutableFindById(id);
    if (book == nullptr) {
        return false;
    }
    book->borrow();
    return true;
}

bool Library::returnBook(int id) {
    Book* book = mutableFindById(id);
    if (book == nullptr) {
        return false;
    }
    book->giveBack();
    return true;
}

std::size_t Library::size() const noexcept {
    return books_.size();
}

Book* Library::mutableFindById(int id) {
    for (Book& book : books_) {
        if (book.id() == id) {
            return &book;
        }
    }
    return nullptr;
}

} // namespace library
