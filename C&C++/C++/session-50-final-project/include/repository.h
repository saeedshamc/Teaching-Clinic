#pragma once

#include <string>
#include <vector>

#include "book.h"

namespace library {

// مخزن داده: تنها لایه‌ای که می‌داند داده کجا و چگونه ذخیره می‌شود.
// بقیهٔ برنامه فقط از این کلاس می‌پرسد.
class BookRepository {
public:
    explicit BookRepository(std::string filePath);

    // اگر فایل نباشد، لیست خالی برمی‌گردد (اجرای اول).
    // اگر خطی خراب باشد، std::runtime_error پرتاب می‌شود.
    std::vector<Book> load() const;

    bool save(const std::vector<Book>& books) const;

    const std::string& filePath() const noexcept;

private:
    std::string filePath_;
};

} // namespace library
