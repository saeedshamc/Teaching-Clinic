# جلسهٔ ۴۴ — مبانی CMake

> دستور `g++ book.cpp stats.cpp main.cpp -o app` تا وقتی سه فایل دارید قابل‌تحمل است. با ده فایل، دو کتابخانه و سه سیستم‌عامل، دیگر نه.

---

## اهداف این جلسه

1. `CMakeLists.txt` بنویسید و پروژه را با آن بسازید.
2. تفاوت `add_executable` و `add_library` را بدانید.
3. `target_include_directories` و `target_link_libraries` را با `PUBLIC`/`PRIVATE` به کار ببرید.
4. تفاوت Debug و Release (و `NDEBUG`) را ببینید.
5. ساخت را در پوشهٔ `build/` جدا نگه دارید (out-of-source build).

---

## ۱. CMake چه می‌کند؟

CMake **کامپایلر نیست**. یک «تولیدکنندهٔ فایل ساخت» است:

```
CMakeLists.txt ──cmake──▶ Makefile / build.ninja / .vcxproj ──▶ کامپایلر
```

مزیت: یک فایل پیکربندی، روی لینوکس (Make یا Ninja)، ویندوز (Visual Studio) و مک (Xcode) کار می‌کند. کتابخانه‌های بزرگ C++ (OpenCV، Qt، Boost) هم با همین ساخته می‌شوند.

---

## ۲. کوچک‌ترین `CMakeLists.txt` ممکن

```cmake
cmake_minimum_required(VERSION 3.16)
project(hello LANGUAGES CXX)
add_executable(hello main.cpp)
```

```bash
cmake -S . -B build      # پیکربندی: از همین پوشه، خروجی در build/
cmake --build build      # ساخت
./build/hello            # اجرا (در لینوکس/مک)
```

| بخش | معنی |
|---|---|
| `-S .` | پوشهٔ منبع (جایی که `CMakeLists.txt` هست) |
| `-B build` | پوشهٔ ساخت؛ هر چیزی که CMake تولید می‌کند اینجا می‌رود |
| `--build build` | ساخت با ابزار مناسب همان سیستم (Make، Ninja، MSBuild) |

**چرا `build/` جدا؟** چون فایل‌های تولیدشده (`CMakeCache.txt`، `CMakeFiles/`، `.o`، فایل‌های `.vcxproj`) نباید با کد شما قاطی شوند و نباید در Git بروند. `.gitignore` این دوره همین `build/` را نادیده می‌گیرد.

---

## ۳. پروژهٔ این جلسه

```
examples/cmake_project/
├── CMakeLists.txt
├── include/
│   ├── book.h
│   └── stats.h
└── src/
    ├── book.cpp
    ├── stats.cpp
    └── main.cpp
```

دو کتابخانهٔ کوچک و یک برنامه:

```cmake
cmake_minimum_required(VERSION 3.16)

project(inventory
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ نمونهٔ CMake برای دورهٔ C++"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(catalog STATIC src/book.cpp)
target_include_directories(catalog PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)

add_library(stats STATIC src/stats.cpp)
target_include_directories(stats PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)

add_executable(inventory_app src/main.cpp)
target_link_libraries(inventory_app PRIVATE catalog stats)
```

نکته‌های مهم:

1. **`STATIC` یعنی کتابخانهٔ ایستا** (`.a`/`.lib`). گزینه‌های دیگر: `SHARED` (`.so`/`.dll`)، `MODULE`، یا حذف نوع برای انتخاب پیش‌فرض.
2. **`PUBLIC` در `target_include_directories`** یعنی: «این مسیر هدر برای خودِ کتابخانه و برای هر کسی که به آن لینک می‌شود لازم است». `PRIVATE` یعنی فقط برای خودش.
3. **`PRIVATE` در `target_link_libraries`** یعنی وابستگی جزئیات پیاده‌سازی برنامه است.
4. `CMAKE_CXX_EXTENSIONS OFF` یعنی `-std=c++17` به‌جای `-std=gnu++17`؛ کد قابل‌انتقال‌تر.

خروجی واقعی پیکربندی روی ویندوز (CMake 4.2.3، مولد Visual Studio 18 2026، کامپایلر MSVC 19.51):

```
-- نوع ساخت: چندانتخابی (Debug;Release;MinSizeRel;RelWithDebInfo)
-- کامپایلر: MSVC 19.51.36246.0
-- هدف‌ها: catalog (کتابخانه)، stats (کتابخانه)، inventory_app (برنامه)
-- Configuring done (1.6s)
-- Generating done (0.0s)
-- Build files have been written to: .../cmake_project/build
```

و ساخت:

```
  stats.vcxproj -> .../build/Debug/stats.lib
  inventory_app.vcxproj -> .../build/Debug/inventory_app.exe
```

خروجی واقعی برنامه:

```
--- کتاب‌ها ---
  1 — C++ Primer (2013)
  2 — Effective Modern C++ (2014)
--- آمار ---
  میانگین سال‌ها: 2013.5
  جدیدترین سال: 2014
```

---

## ۴. Debug و Release

```bash
cmake -S . -B build                     # پیش‌فرض ما: Debug
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

| نوع ساخت | پرچم‌های معمول | کاربرد |
|---|---|---|
| `Debug` | `-g -O0` | دیباگ، `assert` فعال |
| `Release` | `-O3 -DNDEBUG` | انتشار، `assert` حذف می‌شود |
| `RelWithDebInfo` | `-O2 -g` | پروفایل با اطلاعات دیباگ |

**دو نکتهٔ مهم:**

1. روی ویندوز با مولد Visual Studio، پروژه «چندانتخابی» است: نوع ساخت در زمان **ساخت** انتخاب می‌شود (`--config Release`) و خروجی در `build/Release/` می‌رود. روی لینوکس با Make/Ninja، نوع در زمان **پیکربندی** انتخاب می‌شود و خروجی مستقیماً در `build/` است.
2. `NDEBUG` تعریف‌شده یعنی `assert` حذف می‌شود. پس **هیچ کار ضروری‌ای را داخل `assert` نگذارید**:

```cpp
assert(saveToFile());    // ❌ در Release اجرا نمی‌شود!
```

خروجی واقعی `01_build_types.cpp` در دو حالت:

```
  NDEBUG تعریف نشده (Debug): assert فعال است
  بهینه‌سازی خاموش است
  __cplusplus = 201703
  کامپایلر: GCC 15.2
  assert(2 + 2 == 4) رد نشد
```

```
  NDEBUG تعریف شده (Release)
  بهینه‌سازی روشن است
  __cplusplus = 201703
  کامپایلر: GCC 15.2
  assert(2 + 2 == 4) رد نشد
```

فقط خط اول و دوم تفاوت دارند — یعنی ماکروهای `NDEBUG` و `__OPTIMIZE__` همان چیزی هستند که CMake با `CMAKE_BUILD_TYPE` تنظیم می‌کند.

---

## ۵. دستورهای پرکاربرد CMake

| دستور | کار |
|---|---|
| `add_executable(app src/main.cpp)` | برنامهٔ اجرایی |
| `add_library(core STATIC src/core.cpp)` | کتابخانه |
| `target_include_directories(core PUBLIC include)` | مسیر هدرها |
| `target_link_libraries(app PRIVATE core)` | وابستگی |
| `target_compile_options(core PRIVATE -Wall -Wextra)` | پرچم کامپایلر |
| `target_compile_definitions(core PRIVATE VERSION="1.0")` | تعریف ماکرو |
| `target_compile_features(core PUBLIC cxx_std_17)` | نیازمندی زبان |
| `message(STATUS "...")` | چاپ پیام هنگام پیکربندی |
| `install(TARGETS app DESTINATION bin)` | نصب |

در `CMakeLists.txt` این پروژه پرچم‌های هشدار را فقط برای GCC/Clang اضافه کردیم تا روی MSVC خطا ندهد:

```cmake
target_compile_options(catalog PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
```

`$<...>` یک «عبارت مولد» (generator expression) است: شرط در زمان تولید فایل ساخت ارزیابی می‌شود. اینجا یعنی «اگر زبان C++ و کامپایلر GNU یا Clang بود، این پرچم‌ها را بده».

---

## ۶. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_build_types.cpp` | `NDEBUG`، `__OPTIMIZE__`، `assert`، تفاوت Debug/Release |
| `examples/cmake_project/CMakeLists.txt` | پروژهٔ کامل: دو کتابخانه + برنامه |
| `examples/cmake_project/include/book.h` | مدل کتاب |
| `examples/cmake_project/include/stats.h` | توابع آمار |
| `examples/cmake_project/src/book.cpp` | پیاده‌سازی مدل |
| `examples/cmake_project/src/stats.cpp` | پیاده‌سازی آمار |
| `examples/cmake_project/src/main.cpp` | برنامه |
| `exercises/CMakeLists.txt` | تمرین: فایل ناقص |
| `exercises/solution/CMakeLists.txt` | راه‌حل |

---

## ۷. اشتباهات رایج

1. **ساخت داخل پوشهٔ منبع** (`cmake .`) → فایل‌های تولیدشده همه‌جا پخش می‌شوند. همیشه `-B build`.
2. **فراموش کردن `cmake_minimum_required`** → رفتار نسخه‌های مختلف CMake غیرقابل‌پیش‌بینی می‌شود.
3. **ننوشتن فایل منبع جدید در `add_executable`** → خطای undefined reference هنگام لینک.
4. **`include_directories` سراسری به‌جای `target_include_directories`** → مسیرها به همهٔ هدف‌ها سرریز می‌شوند. هدف‌محور بنویسید.
5. **`PRIVATE` گذاشتن مسیر هدرِ کتابخانه‌ای که مصرف‌کننده هم به آن نیاز دارد** → خطای «file not found» در برنامه.
6. **کار ضروری داخل `assert`** → در Release حذف می‌شود.
7. **کش قدیمی بعد از تغییر کامپایلر یا پوشه** → `CMakeCache.txt` را پاک کنید یا پوشهٔ `build` را از نو بسازید.
8. **اضافه‌کردن `build/` به Git** → `.gitignore` را جدی بگیرید.
9. **انتظار `-Wall` روی MSVC** → پرچم‌ها را با شرط کامپایلر بدهید، وگرنه خطای پیکربندی/ساخت می‌گیرید.

---

## ۸. بهترین شیوه‌ها

- همیشه `-S`/`-B` و پوشهٔ `build/` جدا.
- هدف‌محور بنویسید (`target_*`) نه سراسری (`include_directories`، `link_libraries`).
- نوع ساخت پیش‌فرض را در `CMakeLists.txt` برای پروژه‌های تک‌پیکربندی تعیین کنید:

```cmake
if(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)
    set(CMAKE_BUILD_TYPE Debug CACHE STRING "نوع ساخت" FORCE)
endif()
```

- استاندارد زبان را صریح تعیین کنید (`CMAKE_CXX_STANDARD` + `STANDARD_REQUIRED`).
- پرچم هشدار را با شرط کامپایلر بدهید.
- `message(STATUS ...)` برای اطلاعات مهم پیکربندی (نسخه، نوع ساخت، هدف‌ها).
- وابستگی‌ها را با `find_package` وارد کنید، نه با مسیر مطلق هاردکدشده.

---

## ۹. خلاصه

- CMake فایل ساخت تولید می‌کند؛ کامپایلر نیست.
- `add_library` برای کتابخانه، `add_executable` برای برنامه، `target_link_libraries` برای اتصال.
- `PUBLIC` یعنی مصرف‌کننده هم نیاز دارد؛ `PRIVATE` یعنی جزئیات داخلی.
- Debug/Release با `NDEBUG` و `__OPTIMIZE__` تفاوت می‌کند؛ `assert` در Release حذف می‌شود.
- همیشه در `build/` جدا بسازید و آن را در Git نگذارید.

---

## ۱۰. تمرین‌ها

### تمرین ۱ — افزودن کتابخانه با `add_library` (متوسط)

`exercises/`: یک برنامه داریم (`src/main.cpp`) که از `mathlib` استفاده می‌کند، ولی `CMakeLists.txt` ناقص است. سه TODO را کامل کنید.

اگر فقط `cmake -S . -B build && cmake --build build` بزنید، خطای واقعی این است:

```
exercises/src/main.cpp(2,10): error C1083: Cannot open include file: 'mathlib.h': No such file or directory
```

یعنی CMake اصلاً `mathlib.cpp` را کامپایل نکرده و مسیر `include/` را هم نمی‌شناسد. پاسخ در `exercises/solution/CMakeLists.txt`:

```cmake
add_library(mathlib STATIC ${CMAKE_CURRENT_SOURCE_DIR}/../src/mathlib.cpp)
target_include_directories(mathlib PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/../include)
add_executable(mathdemo ${CMAKE_CURRENT_SOURCE_DIR}/../src/main.cpp)
target_link_libraries(mathdemo PRIVATE mathlib)
```

خروجی راه‌حل:

```
--- mathlib ---
  factorial(5) = 120
  isPrime(97)  = بله
  isPrime(91)  = خیر
  gcd(48, 18)  = 6
```

سه نکته:

1. `PUBLIC` روی `target_include_directories` باعث می‌شود `mathdemo` به‌طور خودکار `include/` را ببیند — همان «انتقال نیازمندی» که CMake را مفید می‌کند.
2. اگر `mathlib.cpp` را در `add_executable` هم اضافه می‌کردید، برنامه ساخته می‌شد ولی درسِ «کتابخانه» را از دست می‌دادید.
3. `91 = 7 × 13` است، پس `isPrime(91)` باید **خیر** بدهد؛ اگر «بله» گرفتید، شرط `divisor * divisor <= n` را بررسی کنید.

راه‌حل: `exercises/solution/CMakeLists.txt`

---

## ۱۱. پایان فاز ۷

| شرط پذیرش | وضعیت |
|---|---|
| پروژهٔ چندفایلی با هدر و guard | ✅ `session-43-multifile-build/examples/library` |
| namespace اختصاصی | ✅ `namespace library` و `namespace catalog` |
| ساخت با CMake | ✅ `cmake -S . -B build && cmake --build build` |
| بدون هشدار با `-Wall -Wextra -Wpedantic` | ✅ همهٔ فایل‌ها با GCC 15.2 |

اگر جایی گیر کردید:

| مشکل | جلسه |
|---|---|
| نام‌ها با هم تصادم می‌کنند | ۴۰ |
| کامپایلر می‌گوید `const` را دور می‌ریزم | ۴۱ |
| downcast امن می‌خواهم | ۴۲ |
| `multiple definition` | ۴۳ |
| CMake فایل جدید را نمی‌بیند | ۴۴ |

---

## ۱۲. قدم بعدی

فاز ۷ تمام شد. فاز ۸ (جلسات ۴۵–۴۹) ابزار و همزمانی است: دیباگ با `gdb`، برنامه‌نویسی چندنخی با `std::thread` و `mutex`، الگوهای طراحی، ویژگی‌های C++11 تا C++20 و `chrono`/`optional`/`variant`. بعد از آن، جلسهٔ ۵۰ پروژهٔ نهایی را می‌سازد.
