# جلسهٔ ۴۹ — chrono، optional و variant

> سه ابزار کوچک کتابخانهٔ استاندارد که هر کدام یک «حالت خاص» را از کد حذف می‌کنند: زمان، نبودِ مقدار، و چند نوعیِ مقدار. بدون آن‌ها معمولاً به `-1`، `nullptr`، `void*` و پرچم‌های جداگانه می‌رسید.

---

## اهداف این جلسه

1. زمان را با `std::chrono` اندازه بگیرید و بدانید `steady_clock` چه تفاوتی با `system_clock` دارد.
2. با `std::optional` نبودِ مقدار را در نوع بیان کنید، نه با مقدار جادویی.
3. با `std::variant` و `std::visit` یک مقدار چندنوعی را امن مدیریت کنید.
4. `std::any` و `std::filesystem` را بشناسید و بدانید چه زمانی به سراغشان نروید.

---

## ۱. `std::chrono`

`examples/01_chrono.cpp`:

```cpp
using Clock = std::chrono::steady_clock;

const Clock::time_point start = Clock::now();
const long long sum = busySum(values);
const Clock::time_point end = Clock::now();

const auto microseconds = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
const std::chrono::duration<double, std::milli> milliseconds = end - start;
```

خروجی واقعی:

```
  جمع: 20000100000
  زمان جمع‌کردن: 441 میکروثانیه
  همان زمان: 0.441718 میلی‌ثانیه
  خواب: 50 میلی‌ثانیه (بیشتر یا مساوی 50)
  1 دقیقه = 60000 میلی‌ثانیه
```

سه مفهوم:

| مفهوم | معنی |
|---|---|
| `time_point` | یک لحظه در زمان |
| `duration` | یک فاصله (ثانیه، میلی‌ثانیه، ...) |
| `clock` | منبع زمان |

### کدام ساعت؟

| ساعت | کاربرد | هشدار |
|---|---|---|
| `steady_clock` | اندازه‌گیری فاصله و بنچمارک | یکنوا؛ هرگز عقب نمی‌رود |
| `system_clock` | تاریخ و ساعت واقعی، تبدیل به `time_t` | کاربر یا NTP می‌تواند آن را عقب ببرد |
| `high_resolution_clock` | دقیق‌ترین | در برخی پیاده‌سازی‌ها نام دیگر `system_clock` است |

**برای اندازه‌گیری زمان اجرا همیشه `steady_clock`.** اگر ساعت وسط اندازه‌گیری عقب برود، مدت منفی می‌گیرید.

نکتهٔ مهم برای بنچمارک: زمان‌های این‌قدر کوچک (۴۴۱ میکروثانیه) تحت تأثیر کش، بار سیستم و حالت CPU هستند. یک اجرا معیار نیست؛ چند اجرا و میانه بگیرید.

---

## ۲. `std::optional`

`examples/02_optional.cpp`:

```cpp
std::optional<int> parsePositive(const std::string& text) {
    try {
        std::size_t consumed = 0;
        const int value = std::stoi(text, &consumed);
        if (consumed != text.size() || value <= 0) {
            return std::nullopt;
        }
        return value;
    } catch (const std::invalid_argument&) {
        return std::nullopt;
    } catch (const std::out_of_range&) {
        return std::nullopt;
    }
}
```

و مصرف:

```cpp
if (const std::optional<std::size_t> index = findIndex(names, "مهدی")) {
    std::cout << *index;
}
const std::optional<std::size_t> missing = std::nullopt;
missing.value_or(999);
```

خروجی واقعی:

```
  ورودی "42" → مقدار 42
  ورودی "-7" → نامعتبر (nullopt)
  ورودی "abc" → نامعتبر (nullopt)
  ورودی "12x" → نامعتبر (nullopt)
  ورودی "1000" → مقدار 1000
  ورودی "" → نامعتبر (nullopt)
  مهدی در اندیس 1
  لیلا پیدا شد: خیر
  اندیس پیش‌فرض: 999
```

چرا بهتر از `-1` یا `nullptr`؟

1. **در نوع دیده می‌شود:** امضای `std::optional<int>` می‌گوید «ممکن است مقداری نباشد». `int` نمی‌گوید.
2. **مقدار جادویی حذف می‌شود:** `-1` برای «نامعتبر» فقط تا وقتی کار می‌کند که `-1` مقدار معتبر نباشد.
3. **دسترسی ایمن:** `has_value()`، `value_or()`، `value()` (که `std::bad_optional_access` پرتاب می‌کند).

قاعده‌ها:

- از `optional` برای «نبود طبیعی مقدار» استفاده کنید، نه برای خطای واقعی (آن‌جا استثنا یا `expected` در C++23).
- `optional<T>` اندازه‌اش از `T` بزرگ‌تر است (یک `bool` داخلی)؛ برای انواع سنگین `optional<unique_ptr<T>>` یا مرجع در نظر بگیرید.
- `optional<T&>` مجاز نیست؛ برای مرجع از `T*` استفاده کنید.
- `*opt` روی `nullopt` رفتار تعریف‌نشده دارد؛ همیشه اول بررسی کنید یا `value_or` بدهید.

---

## ۳. `std::variant` و `std::visit`

`examples/03_variant.cpp`:

```cpp
using Value = std::variant<int, double, std::string>;

struct Printer {
    void operator()(int value) const { std::cout << "  int    : " << value << "\n"; }
    void operator()(double value) const { std::cout << "  double : " << value << "\n"; }
    void operator()(const std::string& value) const { std::cout << "  string : " << value << "\n"; }
};

for (const Value& value : values) {
    std::visit(Printer{}, value);
}
```

خروجی واقعی:

```
  int    : 42
  double : 3.14
  string : سلام
  int    : 7
  --- بررسی نوع ---
  اندیس 0 (int) → مقدار صحیح 42
  اندیس 1 (double)
  اندیس 2 (string)
  اندیس 0 (int) → مقدار صحیح 7
  مقدار به‌صورت رشته: variant
```

سه راه دسترسی:

| روش | امنیت |
|---|---|
| `std::visit` | بهترین؛ کامپایلر همهٔ حالت‌ها را بررسی می‌کند |
| `std::get<T>(v)` | اگر نوع فعلی `T` نباشد، `std::bad_variant_access` |
| `std::get_if<T>(&v)` | اشاره‌گر می‌دهد یا `nullptr`؛ بدون استثنا |
| `v.index()` | شمارهٔ نوع فعلی؛ برای منطق مبتنی بر اندیس |

`std::variant` جای وراثت چندریخت را در حالت‌های کوچک و بسته می‌گیرد: وقتی مجموعهٔ نوع‌ها **ثابت و کم** است، variant ساده‌تر و سریع‌تر است (بدون تخصیص حافظهٔ heap و بدون `virtual`). وقتی مجموعه باز است یا نوع‌ها رفتار پیچیده دارند، چندریختی (جلسهٔ ۲۲) بهتر است.

---

## ۴. دو ابزار دیگر

### `std::any` (C++17)

نگه‌دارندهٔ **هر** نوعی. انعطاف‌پذیر ولی ناامن: نوع را در زمان اجرا با `any_cast` می‌گیرید و اگر اشتباه بدهید استثنا می‌گیرید. تقریباً همیشه `std::variant` انتخاب بهتری است، چون مجموعهٔ نوع‌ها را صریح می‌کند.

### `std::filesystem` (C++17)

برای کار با مسیرها، پوشه‌ها و فایل‌ها:

```cpp
#include <filesystem>
namespace fs = std::filesystem;

for (const fs::directory_entry& entry : fs::directory_iterator(".")) {
    std::cout << entry.path() << " " << entry.file_size() << "\n";
}
```

با GCC 8 به قبل باید `-lstdc++fs` هم بدهید؛ در GCC 9 به بعد (و ۱۵ که اینجا استفاده می‌شود) بخشی از کتابخانه است.

---

## ۵. جدول انتخاب

| نیاز | ابزار |
|---|---|
| اندازه‌گیری مدت اجرا | `std::chrono::steady_clock` |
| تاریخ و ساعت واقعی | `std::chrono::system_clock` |
| خواب کنترل‌شده | `std::this_thread::sleep_for` |
| «شاید مقداری نباشد» | `std::optional` |
| «یکی از چند نوع مشخص» | `std::variant` + `std::visit` |
| «هر نوعی، نمی‌دانم چه» | `std::any` (با احتیاط) |
| پیمایش فایل و پوشه | `std::filesystem` |
| خطای قابل‌بازیابی از تابع | استثنا یا `std::optional` |

---

## ۶. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_chrono.cpp` | `steady_clock`، `duration_cast`، `sleep_for` |
| `examples/02_optional.cpp` | `nullopt`، `value_or`، `has_value` |
| `examples/03_variant.cpp` | `variant`، `visit`، `get_if`، `index` |
| `exercises/exercise_01.cpp` | تمرین: تقسیم امن |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۷. اشتباهات رایج

1. **اندازه‌گیری با `clock()`** → زمان CPU همهٔ نخ‌ها را جمع می‌کند، نه زمان واقعی.
2. **`system_clock` برای بنچمارک** → با تنظیم ساعت می‌تواند منفی شود.
3. **فراموش‌کردن `duration_cast`** → خطای کامپایل طولانی دربارهٔ تبدیل واحدها.
4. **`*opt` بدون بررسی** → رفتار تعریف‌نشده روی `nullopt`.
5. **`opt.value()` در مسیر عادی** → استثنا؛ `value_or` یا `if` بهتر است.
6. **`variant` با دو نوع یکسان** → `std::get<T>` مبهم می‌شود.
7. **`std::get<T>(v)` با نوع اشتباه** → `std::bad_variant_access` در زمان اجرا.
8. **`visit` بدون پوشش همهٔ نوع‌ها** → خطای کامپایل (این خوب است؛ همان امنیت variant).
9. **`any` به‌جای `variant`** → نوع در زمان اجرا گم می‌شود و خوانایی پایین می‌آید.
10. **اندازه‌گیری یک اجرا** → نویز؛ چند اجرا و میانه بگیرید.

---

## ۸. بهترین شیوه‌ها

- برای مدت‌زمان از `steady_clock` و `duration_cast` صریح استفاده کنید.
- `auto` را همراه `duration_cast` بدهید تا واحد را فراموش نکنید؛ یا `duration<double, std::milli>` بگیرید.
- `optional` را در امضای تابع بگذارید تا نبودِ مقدار بخشی از قرارداد باشد.
- برای نوع‌های بستهٔ کوچک `variant` + `visit`، برای سلسله‌مراتب باز چندریختی.
- خروجی `optional` را در مرزهای برنامه (ورودی کاربر، فایل، شبکه) به‌کار ببرید.
- `filesystem` را با `error_code` (نسخهٔ بدون استثنا) در کد کتابخانه‌ای استفاده کنید.

---

## ۹. خلاصه

- `chrono` سه مفهوم دارد: `clock`، `time_point`، `duration`؛ برای بنچمارک `steady_clock`.
- `optional` نبودِ مقدار را در نوع بیان می‌کند و مقدار جادویی را حذف می‌کند.
- `variant` یک مقدار از چند نوع مشخص است؛ `visit` دسترسی امن و کامل می‌دهد.
- `any` انعطاف می‌دهد ولی نوع را از دست می‌دهد؛ تقریباً همیشه `variant` بهتر است.
- `filesystem` کار با مسیر و فایل را استاندارد و قابل‌انتقال می‌کند.

---

## ۱۰. تمرین‌ها

### تمرین ۱ — تقسیم امن با `optional` (متوسط)

`exercises/exercise_01.cpp` تقسیم می‌کند و برای مخرج صفر `inf` چاپ می‌کند:

```
  10 / 2 = 5.000000
  7 / 0 = inf
  -9 / 3 = -3.000000
```

1. در `safeDivide` شرط `b == 0.0` را بررسی کنید و `std::nullopt` برگردانید.
2. در `main` نتیجه را با `if (result)` بررسی کنید.

خروجی راه‌حل:

```
  10 / 2 = 5.000000
  7 / 0 = تقسیم بر صفر
  -9 / 3 = -3.000000
```

**سؤال:** چرا `inf` چاپ می‌شد و کرش نمی‌کرد؟ (پاسخ: تقسیم اعشاری بر صفر در IEEE 754 بی‌نهایت می‌دهد و رفتار تعریف‌نشده نیست؛ برای همین باگ بی‌صداست و باید در نوع بیان شود.)

**چالش اضافه:** تابعی بنویسید که `std::variant<double, std::string>` برگرداند: یا نتیجه، یا پیام خطا. سپس با `std::visit` هر دو حالت را چاپ کنید.

---

## ۱۱. پایان فاز ۸

| شرط پذیرش | وضعیت |
|---|---|
| برنامهٔ باگ‌دار با gdb دیباگ شود | ✅ `session-45-gdb` (bt، print، watch، frame) |
| شمارش درست با و بدون mutex | ✅ `session-46-threads` (۱۶۱۷۸۶ در برابر ۴۰۰۰۰۰) |
| الگوهای طراحی | ✅ `session-47-design-patterns` (Singleton، Factory، Strategy) |
| ویژگی‌های مدرن C++ | ✅ `session-48-modern-cpp` (structured bindings، `string_view`، `constexpr`) |
| `chrono`، `optional`، `variant` | ✅ `session-49-std-utilities` |
| بدون هشدار با `-Wall -Wextra -Wpedantic` | ✅ همهٔ فایل‌ها با GCC 15.2 |

اگر جایی گیر کردید:

| مشکل | جلسه |
|---|---|
| برنامه کرش می‌کند و نمی‌دانم کجا | ۴۵ |
| جواب با نخ‌ها اشتباه می‌شود | ۴۶ |
| کد پر از `if` برای انتخاب رفتار | ۴۷ |
| کد طولانی و قدیمی | ۴۸ |
| تابع باید «شاید هیچ» برگرداند | ۴۹ |

---

## ۱۲. قدم بعدی

فاز ۸ تمام شد. جلسهٔ ۵۰ آخرین جلسه است: پروژهٔ نهایی «سیستم مدیریت کتابخانه» که همهٔ این‌ها را کنار هم می‌گذارد — کلاس‌های مدل، مخزن داده، ذخیره در فایل، منوی کنسولی و CMake، بدون یک `new` خام.
