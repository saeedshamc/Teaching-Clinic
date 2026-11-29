// پروژهٔ نهایی دورهٔ C++ — سیستم مدیریت کتابخانه
// لایهٔ رابط کاربری: منوی کنسولی، ورودی، چاپ و ذخیره در پایان.
#include <cstddef>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

#include "library.h"
#include "repository.h"

namespace {

void printBooks(const std::vector<library::Book>& books) {
    if (books.empty()) {
        std::cout << "  (کتابی یافت نشد)\n";
        return;
    }
    for (const library::Book& book : books) {
        std::cout << "  [" << book.id() << "] " << book.title() << " — " << book.author() << " ("
                  << book.year() << ") " << (book.isAvailable() ? "موجود" : "امانت داده شده")
                  << "\n";
    }
}

void printMenu() {
    std::cout << "\n  --- منوی کتابخانه ---\n"
              << "  1) افزودن کتاب\n"
              << "  2) نمایش همه\n"
              << "  3) جستجو با عنوان\n"
              << "  4) امانت گرفتن\n"
              << "  5) بازگرداندن\n"
              << "  6) حذف\n"
              << "  7) نمایش مرتب بر اساس سال\n"
              << "  0) خروج\n";
}

// خواندن یک خط کامل؛ رشتهٔ خالی هم یک ورودی معتبر است.
std::string readLine(const std::string& prompt) {
    std::cout << prompt;
    std::string line;
    std::getline(std::cin, line);
    return line;
}

int readInt(const std::string& prompt) {
    const std::string line = readLine(prompt);
    try {
        return std::stoi(line);
    } catch (const std::exception&) {
        return -1;
    }
}

} // namespace

int main(int argc, char* argv[]) {
    const std::string path = (argc > 1) ? argv[1] : "library_data.txt";
    const library::BookRepository repository(path);

    std::vector<library::Book> loaded;
    try {
        loaded = repository.load();
    } catch (const std::exception& error) {
        std::cout << "  خطا در خواندن داده: " << error.what() << "\n";
    }

    library::Library library(std::move(loaded));
    std::cout << "  کتابخانه با " << library.size() << " کتاب از " << path << " بارگذاری شد\n";

    bool running = true;
    while (running) {
        printMenu();
        const int choice = readInt("  انتخاب: ");

        try {
            switch (choice) {
                case 1: {
                    const std::string title = readLine("  عنوان: ");
                    const std::string author = readLine("  نویسنده: ");
                    const int year = readInt("  سال انتشار: ");
                    const int id = library.addBook(title, author, year);
                    std::cout << "  اضافه شد با شناسهٔ " << id << "\n";
                    break;
                }
                case 2:
                    printBooks(library.all());
                    break;
                case 3: {
                    const std::string query = readLine("  بخشی از عنوان: ");
                    printBooks(library.findByTitle(query));
                    break;
                }
                case 4: {
                    const int id = readInt("  شناسهٔ کتاب: ");
                    std::cout << (library.lend(id) ? "  امانت داده شد\n" : "  یافت نشد\n");
                    break;
                }
                case 5: {
                    const int id = readInt("  شناسهٔ کتاب: ");
                    std::cout << (library.returnBook(id) ? "  بازگردانده شد\n" : "  یافت نشد\n");
                    break;
                }
                case 6: {
                    const int id = readInt("  شناسهٔ کتاب: ");
                    std::cout << (library.removeBook(id) ? "  حذف شد\n" : "  یافت نشد\n");
                    break;
                }
                case 7:
                    printBooks(library.sortedByYear());
                    break;
                case 0:
                    running = false;
                    break;
                default:
                    std::cout << "  گزینهٔ نامعتبر\n";
                    break;
            }
        } catch (const std::exception& error) {
            std::cout << "  خطا: " << error.what() << "\n";
        }
    }

    if (repository.save(library.all())) {
        std::cout << "  ذخیره شد در " << path << "\n";
    } else {
        std::cout << "  ذخیره‌سازی ناموفق بود: " << path << "\n";
    }
    return 0;
}
