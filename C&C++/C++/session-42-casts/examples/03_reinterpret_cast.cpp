// 03_reinterpret_cast.cpp — reinterpret_cast: بازتفسیر بیت‌ها و خطرهایش
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o reinterpret_demo examples/03_reinterpret_cast.cpp

#include <cstdint>
#include <cstring>
#include <iostream>

int main() {
    std::cout << "--- بایت‌های یک عدد ---\n";
    const std::uint32_t value = 0x41424344u;             // کدهای 'A' 'B' 'C' 'D'
    const auto* bytes = reinterpret_cast<const unsigned char*>(&value);
    std::cout << "  0x41424344 بایت‌به‌بایت:";
    for (std::size_t i = 0; i < sizeof(value); ++i) {
        std::cout << " 0x" << std::hex << static_cast<int>(bytes[i]) << std::dec;
    }
    std::cout << "\n  (ترتیب بایت‌ها به معماری بستگی دارد؛ اینجا little-endian)\n";
    std::cout << "  اندازه: " << sizeof(value) << " بایت\n";

    std::cout << "--- اشاره‌گر ↔ عدد ---\n";
    int number = 7;
    const auto address = reinterpret_cast<std::uintptr_t>(&number);
    int* again = reinterpret_cast<int*>(address);
    std::cout << "  آدرس در uintptr_t: " << (address != 0 ? "غیرصفر" : "صفر") << "\n";
    std::cout << "  مقدار از طریق اشاره‌گر بازساخته: " << *again << "\n";

    std::cout << "--- روش درست بازتفسیر بیت‌ها: memcpy ---\n";
    const float one = 1.0f;
    std::uint32_t bits = 0;
    std::memcpy(&bits, &one, sizeof(bits));
    std::cout << "  1.0f در نمایش IEEE-754: 0x" << std::hex << bits << std::dec << "\n";

    std::cout << "--- چرا reinterpret_cast خطرناک است ---\n";
    std::cout << "  هیچ بررسی‌ای نمی‌کند: نه اندازه، نه هم‌ترازی، نه نوع واقعی.\n";
    std::cout << "  sizeof(int)=" << sizeof(int) << "، sizeof(double)=" << sizeof(double)
              << "؛ تبدیل نامتناسب، حافظهٔ دیگر را می‌خواند.\n";
    return 0;
}
