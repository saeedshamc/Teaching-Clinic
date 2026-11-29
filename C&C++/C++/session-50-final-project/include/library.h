#pragma once

#include <cstddef>
#include <string>
#include <vector>

#include "book.h"

namespace library {

// قواعد کسب‌وکار: افزودن، حذف، جستجو، امانت و مرتب‌سازی.
// هیچ اطلاعی از فایل، منو یا چاپ ندارد؛ همین باعث می‌شود قابل تست باشد.
class Library {
public:
    Library() = default;
    explicit Library(std::vector<Book> books);

    int addBook(const std::string& title, const std::string& author, int year);
    bool removeBook(int id);

    const Book* findById(int id) const;
    std::vector<Book> findByTitle(const std::string& query) const;
    std::vector<Book> all() const;
    std::vector<Book> sortedByYear() const;

    bool lend(int id);
    bool returnBook(int id);

    std::size_t size() const noexcept;

private:
    Book* mutableFindById(int id);

    std::vector<Book> books_;
    int nextId_{1};
};

} // namespace library
