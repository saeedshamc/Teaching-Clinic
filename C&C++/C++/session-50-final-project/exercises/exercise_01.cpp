// تمرین ۱ — دو قابلیت جاافتاده در لایهٔ منطق
//
// این نسخهٔ کوچک‌شدهٔ Library است. دو تابع ناقص‌اند:
//   TODO ۱: findByAuthor — جستجوی جزئی در نام نویسنده (بی‌حساس به حروف).
//   TODO ۲: removeById — حذف کتاب و برگرداندن true؛ اگر پیدا نشد false.
//
// الان جستجو همیشه خالی برمی‌گردد و حذف هیچ‌وقت انجام نمی‌شود.
#include <algorithm>
#include <cctype>
#include <iostream>
#include <string>
#include <vector>

namespace {

struct Book {
    int id;
    std::string title;
    std::string author;
    int year;
};

[[maybe_unused]] bool containsIgnoreCase(const std::string& text, const std::string& query) {
    const auto lower = [](unsigned char ch) { return static_cast<char>(std::tolower(ch)); };

    std::string haystack = text;
    std::string needle = query;
    std::transform(haystack.begin(), haystack.end(), haystack.begin(), lower);
    std::transform(needle.begin(), needle.end(), needle.begin(), lower);
    return haystack.find(needle) != std::string::npos;
}

class MiniLibrary {
public:
    void add(int id, const std::string& title, const std::string& author, int year) {
        books_.push_back(Book{id, title, author, year});
    }

    std::vector<Book> findByAuthor(const std::string& query) const {
        std::vector<Book> result;
        // TODO ۱: با containsIgnoreCase(book.author, query) کتاب‌ها را جمع کنید.
        (void)query;
        return result;
    }

    bool removeById(int id) {
        // TODO ۲: با remove_if/erase یا حلقه حذف کنید.
        (void)id;
        return false;
    }

    const std::vector<Book>& all() const {
        return books_;
    }

private:
    std::vector<Book> books_;
};

void print(const std::vector<Book>& books) {
    if (books.empty()) {
        std::cout << "  (خالی)\n";
        return;
    }
    for (const Book& book : books) {
        std::cout << "  " << book.id << ": " << book.title << " — " << book.author << "\n";
    }
}

} // namespace

int main() {
    MiniLibrary library;
    library.add(1, "C++ Primer", "Stanley Lippman", 2013);
    library.add(2, "Effective Modern C++", "Scott Meyers", 2014);
    library.add(3, "Clean Code", "Robert Martin", 2008);

    std::cout << "  نویسندهٔ \"meyers\":\n";
    print(library.findByAuthor("meyers"));

    std::cout << "  حذف شناسهٔ 3: " << (library.removeById(3) ? "انجام شد" : "انجام نشد") << "\n";
    std::cout << "  کتاب‌های باقی‌مانده:\n";
    print(library.all());

    return 0;
}
