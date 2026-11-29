#pragma once

#include <string>

namespace library {

// مدل دادهٔ کتاب: فقط داده و قواعد سادهٔ خودش، بدون هیچ دانشی از فایل یا منو.
class Book {
public:
    Book() = default;

    // سازنده اعتبارسنجی می‌کند؛ شیء نامعتبر ساخته نمی‌شود.
    Book(int id, std::string title, std::string author, int year);

    int id() const noexcept;
    const std::string& title() const noexcept;
    const std::string& author() const noexcept;
    int year() const noexcept;
    bool isAvailable() const noexcept;

    void borrow();
    void giveBack();

    // قالب ذخیره‌سازی: id|title|author|year|available
    std::string toLine() const;
    static Book fromLine(const std::string& line);

private:
    int id_{0};
    std::string title_;
    std::string author_;
    int year_{0};
    bool available_{true};
};

} // namespace library
