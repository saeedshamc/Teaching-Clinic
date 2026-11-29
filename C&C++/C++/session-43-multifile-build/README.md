# جلسهٔ ۴۳ — پروژهٔ چندفایلی و header guard

> یک فایل `.cpp` برای برنامه‌های اسباب‌بازی کافی است. برای هر چیز بزرگ‌تر باید کد را به «واسط» و «پیاده‌سازی» تقسیم کنید.

---

## اهداف این جلسه

1. تفاوت **اعلان** (declaration) و **تعریف** (definition) را دقیق بیان کنید.
2. فایل هدر را با include guard محافظت کنید و بدانید `#pragma once` چه تفاوتی دارد.
3. پروژه را جداگانه کامپایل و بعد لینک کنید.
4. `inline`، `static` و متغیر `inline` (C++17) را در هدر به کار ببرید.
5. خطای `multiple definition` را بشناسید و ریشهٔ آن را رفع کنید.

---

## ۱. اعلان در برابر تعریف

| اصطلاح | چه می‌گوید | چند بار مجاز؟ |
|---|---|---|
| اعلان | «چنین تابعی/متغیری وجود دارد» — امضا، بدون بدنه | هر چند بار |
| تعریف | بدنه/حافظه را تولید می‌کند | **یک بار در کل برنامه** |

```cpp
int add(int a, int b);              // اعلان
int add(int a, int b) { return a + b; }   // تعریف

extern int registrySize;            // اعلان متغیر
int registrySize = 3;               // تعریف
```

خروجی واقعی `01_declaration_vs_definition.cpp`:

```
--- اعلان و تعریف ---
  add(2, 3) = 5
  math::cube(3) = 27
--- extern ---
  registrySize = 3
  بعد از تغییر = 5
--- پیوند داخلی ---
  hidden(4) = 40
--- قاعده ---
  اعلان چند بار مجاز است، تعریف فقط یک بار در کل برنامه.
```

`math::cube` اعلان را داخل namespace و تعریف را بیرون نوشت — همان چیزی که در فایل هدر/منبع اتفاق می‌افتد، فقط در یک فایل.

---

## ۲. چرا هدر؟

کامپایلر C++ هر فایل `.cpp` را مستقل می‌بیند (translation unit). اگر `book.cpp` و `main.cpp` هر دو از `Book` استفاده می‌کنند، هر دو باید تعریف کلاس را ببینند — ولی **تعریف توابع** نباید دو بار تولید شود.

راه‌حل: در هدر فقط اعلان‌ها، در فایل منبع تعریف‌ها.

```
library/
├── book.h      ← واسط: تعریف کلاس، اعلان متدها، چیزهای inline
├── book.cpp    ← پیاده‌سازی
└── main.cpp    ← مصرف‌کننده
```

---

## ۳. include guard

```cpp
#ifndef LIBRARY_BOOK_H
#define LIBRARY_BOOK_H

// محتوا

#endif  // LIBRARY_BOOK_H
```

چرا لازم است؟ چون هدرها زنجیره‌ای include می‌شوند:

```
main.cpp → book.h → (book.h دوباره) ...
```

بار دوم، ماکرو `LIBRARY_BOOK_H` تعریف شده است، پس کل محتوا رد می‌شود. بدون guard، تعریف کلاس دو بار دیده می‌شود و خطای redefinition می‌گیرید.

جایگزین (پرکاربرد ولی استاندارد نیست):

```cpp
#pragma once
```

| | include guard | `#pragma once` |
|---|---|---|
| استاندارد | ✅ بخشی از زبان | ❌ افزونهٔ کامپایلر |
| پشتیبانی | همه | GCC، Clang، MSVC، ... |
| سرعت | کمی کندتر در فایل‌های بزرگ | سریع‌تر |
| تشخیص کپی فایل | — | ممکن است فایل کپی‌شده را یکی بداند |

هر دو را در پروژه‌های واقعی می‌بینید؛ در این دوره guard کلاسیک را استفاده می‌کنیم چون رفتارش کاملاً مشخص است.

---

## ۴. ساخت پروژه: کامپایل جداگانه و لینک

```bash
cd examples/library
mkdir -p build

g++ -std=c++17 -Wall -Wextra -Wpedantic -c book.cpp -o build/book.o
g++ -std=c++17 -Wall -Wextra -Wpedantic -c main.cpp -o build/main.o
g++ build/book.o build/main.o -o build/library_app
./build/library_app
```

`-c` یعنی «فقط کامپایل کن، لینک نکن». دو فایل `.o` (object) تولید می‌شود و مرحلهٔ آخر آن‌ها را لینک می‌کند.

می‌توانید همه را یک‌جا هم بسازید (همان کار، سریع‌تر برای پروژهٔ کوچک):

```bash
g++ -std=c++17 -Wall -Wextra -Wpedantic book.cpp main.cpp -o library_app
```

خروجی واقعی برنامه:

```
--- کتابخانه ---
  1 — C++ Primer (2013)، قدیمی: خیر
  2 — The C++ Programming Language (1985)، قدیمی: بله
--- تابع inline در هدر ---
  عمر کتاب اول تا 2026: 13 سال
--- متغیر inline در هدر ---
  kCurrentYear = 2026
```

`book.h` هیچ بدنه‌ای ندارد جز `ageIn` که `inline` است — دقیقاً چون در هدر است.

---

## ۵. `inline`: تعریف در هدر

```cpp
// در هدر
inline int ageIn(int year) {
    return kCurrentYear - year;
}
```

اگر `inline` نبود و این هدر در دو فایل `.cpp` include می‌شد، لینکر دو تعریف از `ageIn` می‌دید:

```
multiple definition of `library::ageIn(int)'
```

`inline` به لینکر می‌گوید: «این تعریف ممکن است چند بار دیده شود؛ همه را یکی کن». دو کاربرد دارد:

1. تابع کوچک در هدر (نسخهٔ امروزی، برخلاف باور قدیمی، دربارهٔ «درون‌خطی‌کردن» تضمینی نمی‌دهد).
2. متغیر `inline` در C++17:

```cpp
inline constexpr int kCurrentYear = 2026;   // یک نمونهٔ مشترک در کل برنامه
```

قبل از C++17 برای چنین ثابتی مجبور بودید `extern` در هدر و تعریف در یک `.cpp` بنویسید؛ حالا یک خط کافی است.

خروجی واقعی `02_inline_and_static.cpp`:

```
--- inline function ---
  square(7) = 49
--- static محلی ---
  فراخوانی 1
  فراخوانی 2
  فراخوانی 3
--- متغیر هدر ---
  kVersion (inline constexpr) = 3
  kLocalLimit (constexpr) = 5
  Config::kRetries = 2
```

> تفکیک ظریف: `constexpr int kLocalLimit = 5;` در هدر **بدون** `inline` هم کار می‌کند، چون در C++ متغیر `const` سطح namespace به‌طور ضمنی پیوند داخلی دارد — هر فایل ترجمه نسخهٔ خودش را می‌گیرد. ولی اگر آدرس آن را به کد دیگری بدهید یا بخواهید یک نمونهٔ مشترک باشد، `inline` لازم است. برای اطمینان، `inline constexpr` بنویسید.

---

## ۶. `book.h` و `book.cpp` این جلسه

`book.h` (خلاصه):

```cpp
#ifndef LIBRARY_BOOK_H
#define LIBRARY_BOOK_H

#include <string>

namespace library {
inline constexpr int kCurrentYear = 2026;

class Book {
public:
    Book(int id, std::string title, int year);
    int id() const;
    const std::string& title() const;
    int year() const;
    std::string describe() const;
    bool isOld() const;
private:
    int id_;
    std::string title_;
    int year_;
};

inline int ageIn(int year) { return kCurrentYear - year; }
}  // namespace library

#endif  // LIBRARY_BOOK_H
```

`book.cpp`:

```cpp
#include "book.h"
#include <utility>

namespace library {
Book::Book(int id, std::string title, int year)
    : id_(id), title_(std::move(title)), year_(year) {}
// ...
}  // namespace library
```

سه نکته:

1. **هدر هیچ `using namespace` ندارد** (درس جلسهٔ ۴۰) و همه‌چیز در `namespace library` است.
2. **`#include <string>` در هدر لازم است**، چون `std::string` در امضاها آمده. قاعده: هدر باید خودکفا باشد؛ هر چیزی که استفاده می‌کند خودش include کند.
3. **الگوی `#include "book.h"` با گیومه** برای هدرهای پروژه، `#include <string>` با `<>` برای کتابخانه. گیومه اول پوشهٔ فایل جاری را می‌گردد.

---

## ۷. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_declaration_vs_definition.cpp` | اعلان/تعریف، `extern`، پیوند داخلی |
| `examples/02_inline_and_static.cpp` | `inline`، `static` محلی، متغیر `inline` |
| `examples/library/book.h` | هدر با include guard، `inline` در هدر |
| `examples/library/book.cpp` | پیاده‌سازی اعضا |
| `examples/library/main.cpp` | مصرف‌کننده |
| `exercises/exercise_01.cpp` + `student.h` + `student.cpp` | تمرین سه‌فایلی |
| `exercises/solution/student.cpp` | راه‌حل |

---

## ۸. اشتباهات رایج

1. **تعریف تابع غیر `inline` در هدر** → `multiple definition` هنگام لینک.
2. **فراموش کردن include guard** → redefinition وقتی هدر دو مسیر دارد.
3. **`#include "book.cpp"`** → بدترین شکل: کد یک فایل داخل فایل دیگر. همیشه هدر را include کنید.
4. **هدر خودکفا نبودن** → هر فایل باید قبل از هدر شما `<string>` را include کند؛ خطا در جای بی‌ربط ظاهر می‌شود.
5. **متغیر سراسری تعریف‌شده در هدر** (بدون `inline`/`extern`) → چند تعریف.
6. **نبودن include guard با نام یکتا** → `#ifndef UTILS_H` در دو پروژه تصادم می‌کند؛ پیشوند پروژه بگذارید.
7. **وابستگی دایره‌ای هدرها** (`a.h` شامل `b.h` و برعکس) → با forward declaration حل کنید (`class B;`).
8. **کامپایل نکردن فایل `.cpp` جدید** → خطای undefined reference؛ در جلسهٔ ۴۴ CMake این را خودکار می‌کند.

---

## ۹. بهترین شیوه‌ها

- هدر = واسط عمومی؛ هر چیزی که مصرف‌کننده لازم ندارد در `.cpp` بماند.
- include guard با نام یکتای پروژه؛ در پایان `#endif` کامنت بگذارید.
- فقط تابع‌های کوچک را در هدر `inline` کنید؛ بدنه‌های بزرگ را در `.cpp`.
- برای ثابت‌های هدر، `inline constexpr`.
- وابستگی هدرها را کم کنید: `#include` فقط وقتی لازم است، در غیر این صورت اعلان پیش‌رو.
- ترتیب include: هدر خودتان، بعد کتابخانه‌های استاندارد، بعد پروژه — با خط خالی بین گروه‌ها.
- ساخت را خودکار کنید (جلسهٔ ۴۴) تا فراموش نکنید فایل جدید را اضافه کنید.

---

## ۱۰. خلاصه

- اعلان چند بار، تعریف یک بار در کل برنامه.
- هدر واسط است، `.cpp` پیاده‌سازی.
- include guard از تعریف چندبارهٔ کلاس جلوگیری می‌کند؛ `#pragma once` جایگزین غیراستاندارد.
- `-c` فایل object می‌سازد و لینک مرحلهٔ آخر است.
- `inline` اجازهٔ تعریف در هدر می‌دهد؛ `inline constexpr` برای متغیرهای مشترک C++17.
- خطای `multiple definition` ریشه در تعریف (نه اعلان) تکراری دارد.

---

## ۱۱. تمرین‌ها

### تمرین ۱ — پروژهٔ سه‌فایلی (متوسط)

`exercises/`: `student.h` (کامل، تغییرش ندهید)، `student.cpp` (پنج TODO) و `exercise_01.cpp` (برنامهٔ اصلی، کامل).

```bash
cd exercises
g++ -std=c++17 -Wall -Wextra -Wpedantic -c student.cpp -o student.o
g++ -std=c++17 -Wall -Wextra -Wpedantic -c exercise_01.cpp -o exercise_01.o
g++ student.o exercise_01.o -o student
./student
```

خروجی راه‌حل:

```
--- دانشجوها ---
  Sara: 18 — قبول
  Ali: 7 — مردود
میانگین Sara و Ali: 12.5
--- تغییر نمره ---
  Ali بعد از setGrade(12): 12 — قبول
  setGrade(-5) رد شد، نمره ماند: 12
--- ثابت‌های هدر ---
  نمرهٔ قبولی: 10
```

سه نکته:

1. `average` در هدر `inline` است؛ اگر `inline` را بردارید و هدر در دو فایل include شود، خطای multiple definition می‌گیرید.
2. `passed()` از `kPassMark` استفاده می‌کند که `inline constexpr` در هدر است — بدون هیچ تعریف اضافه در `.cpp`.
3. `setGrade(-5)` باید مقدار قبلی را نگه دارد، نه این‌که نمره را منفی کند؛ اعتبارسنجی در `setGrade` است، نه در سازنده.

راه‌حل: `exercises/solution/student.cpp` (با `student.cpp` جابه‌جا کنید یا مستقیم کامپایل کنید):

```bash
g++ -std=c++17 -Wall -Wextra -Wpedantic exercise_01.cpp solution/student.cpp -o student
```

---

## ۱۲. قدم بعدی

جلسهٔ ۴۴ ساخت را خودکار می‌کند: `CMakeLists.txt`، `add_library`، `target_include_directories`، `target_link_libraries` و نوع ساخت — به‌جای دستورهای طولانی `g++` که با هر فایل جدید باید عوض شوند.
