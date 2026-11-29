// 01_build_types.cpp — پرچم‌های ساخت: Debug در برابر Release
// کامپایل ساده:   g++ -std=c++17 -Wall -Wextra -Wpedantic -o build_types examples/01_build_types.cpp
// کامپایل Release: g++ -std=c++17 -O2 -DNDEBUG -Wall -Wextra -Wpedantic -o build_types_rel examples/01_build_types.cpp

#include <cassert>
#include <iostream>

int main() {
#ifdef NDEBUG
    std::cout << "  NDEBUG تعریف شده (Release)\n";
#else
    std::cout << "  NDEBUG تعریف نشده (Debug): assert فعال است\n";
#endif

#ifdef __OPTIMIZE__
    std::cout << "  بهینه‌سازی روشن است\n";
#else
    std::cout << "  بهینه‌سازی خاموش است\n";
#endif

    std::cout << "  __cplusplus = " << __cplusplus << "\n";

#ifdef __GNUC__
    std::cout << "  کامپایلر: GCC " << __GNUC__ << "." << __GNUC_MINOR__ << "\n";
#endif
#ifdef __clang__
    std::cout << "  کامپایلر: Clang " << __clang_major__ << "." << __clang_minor__ << "\n";
#endif
#ifdef _MSC_VER
    std::cout << "  کامپایلر: MSVC " << _MSC_VER << "\n";
#endif

    // در Release این خط حذف می‌شود؛ پس هرگز کار ضروری را داخل assert نگذارید
    assert(2 + 2 == 4);
    std::cout << "  assert(2 + 2 == 4) رد نشد\n";
    return 0;
}
