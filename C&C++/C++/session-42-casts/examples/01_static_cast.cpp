// 01_static_cast.cpp — تبدیل‌های ایمن با static_cast
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o static_cast_demo examples/01_static_cast.cpp

#include <iostream>

enum class Status { ok = 1, warning = 2, error = 3 };

class Base {
public:
    virtual ~Base() = default;

    int id() const {
        return id_;
    }

protected:
    int id_ = 1;
};

class Derived : public Base {
public:
    Derived() {
        id_ = id_;
    }

    int extra() const {
        return extra_;
    }

private:
    int extra_ = 42;
};

int main() {
    std::cout << "--- تبدیل عددی ---\n";
    const double pi = 3.14159;
    const int truncated = static_cast<int>(pi);          // گرد کردن به سمت صفر
    const double widened = static_cast<double>(truncated);
    std::cout << "  double 3.14159 → int: " << truncated << "\n";
    std::cout << "  int " << truncated << " → double: " << widened << "\n";

    std::cout << "--- کاراکتر و کد ---\n";
    const int code = 65;
    std::cout << "  int 65 → char: " << static_cast<char>(code) << "\n";
    std::cout << "  char 'a' → int: " << static_cast<int>('a') << "\n";

    std::cout << "--- enum class ---\n";
    const Status status = Status::warning;
    std::cout << "  Status::warning = " << static_cast<int>(status) << "\n";

    std::cout << "--- void* ---\n";
    int value = 7;
    void* raw = &value;                                  // هر اشاره‌گر شیء → void*
    int* back = static_cast<int*>(raw);                  // بازگشت صریح
    *back = 9;
    std::cout << "  مقدار از طریق void*: " << value << "\n";

    std::cout << "--- سلسله‌مراتب کلاس ---\n";
    Derived derived;
    Base* base = static_cast<Base*>(&derived);            // upcast: بی‌خطر
    Derived* down = static_cast<Derived*>(base);          // downcast: بررسی‌نشده
    std::cout << "  id: " << down->id() << "، extra: " << down->extra() << "\n";

    std::cout << "--- چرا static_cast بهتر از تبدیل C است ---\n";
    std::cout << "  تبدیل C هر کاری می‌کند؛ static_cast فقط تبدیل‌های منطقی را قبول می‌کند.\n";
    return 0;
}
