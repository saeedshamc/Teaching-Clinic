// 02_anonymous_namespace.cpp — anonymous namespace و static: پنهان‌سازی در سطح فایل
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o anonymous examples/02_anonymous_namespace.cpp

#include <iostream>
#include <string>

// هر چیزی در namespace بی‌نام، پیوند داخلی دارد:
// از فایل‌های دیگر قابل دیدن و لینک شدن نیست.
namespace {
    int counter = 0;

    int nextId() {
        return ++counter;
    }

    constexpr int kMaxRetries = 3;
}

// روش قدیمی C برای همین کار: static در سطح فایل
static std::string upperLegacy(const std::string& value) {
    std::string result = value;
    for (char& ch : result) {
        if (ch >= 'a' && ch <= 'z') {
            ch = static_cast<char>(ch - 'a' + 'A');
        }
    }
    return result;
}

namespace parser {
    namespace {
        std::string clean(const std::string& value) {   // parser::(بی‌نام)::clean
            return upperLegacy(value);
        }
    }

    std::string parse(const std::string& value) {
        return clean(value) + "!";
    }
}

namespace writer {
    namespace {
        std::string clean(const std::string& value) {   // writer::(بی‌نام)::clean
            return "<" + upperLegacy(value) + ">";
        }
    }

    std::string write(const std::string& value) {
        return clean(value);
    }
}

int main() {
    std::cout << "--- شناسه در سطح فایل ---\n";
    for (int i = 0; i < 3; ++i) {
        std::cout << "  id: " << nextId() << "\n";
    }

    std::cout << "--- دو clean هم‌نام، بدون تداخل ---\n";
    std::cout << "  parser::parse: " << parser::parse("ali") << "\n";
    std::cout << "  writer::write: " << writer::write("ali") << "\n";

    std::cout << "--- ابزارهای خصوصی همین فایل ---\n";
    std::cout << "  kMaxRetries: " << kMaxRetries << "\n";
    std::cout << "  upperLegacy (static): " << upperLegacy("cpp") << "\n";
    std::cout << "  counter (فقط در همین فایل): " << counter << "\n";
    return 0;
}
