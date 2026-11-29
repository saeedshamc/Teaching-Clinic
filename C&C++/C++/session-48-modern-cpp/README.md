# جلسهٔ ۴۸ — ویژگی‌های مدرن C++

> «C++ مدرن» یک نسخه نیست؛ یک سبک است. کدی که با C++17 کامپایل می‌شود می‌تواند کاملاً C++98 باشد. این جلسه همان فاصله را پر می‌کند.

---

## اهداف این جلسه

1. `auto` را درست به کار ببرید و بدانید کجا خطرناک است.
2. با structured bindings کد `it->first`/`it->second` را حذف کنید.
3. با `std::string_view` بدون کپی رشته بخوانید و دام dangling را بشناسید.
4. محاسبه را با `constexpr` به زمان کامپایل ببرید و با `if constexpr` شاخهٔ نامعتبر نسازید.
5. بدانید C++11/14/17/20 چه چیزهایی اضافه کرده‌اند و `concepts` و `ranges` کجای مسیرند.

---

## ۱. `auto`

```cpp
auto count = values.size();          // std::size_t
auto found = std::find(...);         // iterator
for (const auto& item : items) { }   // بدون کپی
```

`auto` نوع را از مقداردهی استنتاج می‌کند. سه هشدار:

1. **`auto` مرجع را حذف می‌کند.** `auto x = vec[0];` یک کپی است؛ برای مرجع `auto&`.
2. **`const` و `&` را هم حذف می‌کند**، مگر خودتان بنویسید (`const auto&`).
3. **در API عمومی** نوع صریح خواناتر است؛ `auto` برای متغیر محلی و تکرارگر عالی است، برای امضای تابع عمومی نه.

---

## ۲. structured bindings (C++17)

`examples/01_structured_bindings.cpp`:

```cpp
for (const auto& [item, count] : inventory) {
    std::cout << "  " << item << ": " << count << "\n";
}
```

```cpp
const auto [found, name] = findPatient(patients, 2);
```

```cpp
auto& [title, quantity] = stock;
quantity += 5;      // stock.second هم عوض می‌شود
```

خروجی واقعی:

```
  پیدا شد: بله | نام: مهدی
  بیمار: 3 — رضا (29)
  خودکار: 40
  دفتر: 7
  کتاب: 12
  موجودی جدید کتاب: 17
```

نکته‌ها:

- با `auto&` مرجع می‌گیرید، با `auto` کپی. برای `std::map` همیشه `const auto&` بدهید تا از کپی `pair` جلوگیری شود.
- نام‌ها اختیاری‌اند ولی تعدادشان باید با اعضای ساختار بخواند.
- این ویژگی با `struct`، `std::pair`، `std::tuple` و آرایه هم کار می‌کند.
- در C++17 نمی‌توانید از structured binding در capture لامبدا استفاده کنید؛ در C++20 می‌شود.

---

## ۳. `std::string_view` (C++17)

یک `string_view` فقط «اشاره‌گر + طول» است: بدون مالکیت، بدون تخصیص حافظه. برای پارامتر ورودی ایده‌آل است:

```cpp
std::size_t countWords(std::string_view text);       // نه کپی، نه allocation
std::string_view firstWord(std::string_view text);
std::string_view stripPrefix(std::string_view text, std::string_view prefix);
```

هر سه با `std::string` و با رشتهٔ ثابت (`"..."`) بدون کپی کار می‌کنند. خروجی واقعی:

```
  جمله: C++ modern programming with string_view
  تعداد کلمه: 5
  کلمهٔ اول: C++
  طول view: 39 (بدون کپی)
  بعد از حذف پیشوند: patient:42
```

### دام اصلی

`string_view` مالک حافظه نیست. این کد **خراب** است:

```cpp
std::string_view bad = std::string("موقت");  // رشته در پایان عبارت آزاد می‌شود
std::cout << bad;                             // حافظهٔ آزادشده
```

قاعده: `string_view` را فقط به‌عنوان **پارامتر** یا متغیر محلی کوتاه‌عمر استفاده کنید؛ هرگز آن را در کلاس یا ساختار ذخیره نکنید، مگر مطمئن باشید دادهٔ اصلی زنده می‌ماند. تفاوت با `const std::string&`:

| | `const std::string&` | `std::string_view` |
|---|---|---|
| کپی هنگام پاس‌دادن `std::string` | نه | نه |
| کپی هنگام پاس‌دادن `"literal"` | **بله** (ساخت موقت) | نه |
| می‌توان `substr` بدون کپی گرفت | نه | بله |
| ذخیره‌کردن طولانی‌مدت امن است | بله | **خیر** |

---

## ۴. `constexpr` و `if constexpr` (C++17)

```cpp
constexpr int factorial(int n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

static_assert(factorial(5) == 120, "factorial(5) باید 120 باشد");
```

`constexpr` یعنی «اگر ورودی‌ها ثابت باشند، این را در زمان کامپایل حساب کن». `static_assert` تضمین می‌کند نتیجه همان است که انتظار دارید — خطا هنگام کامپایل، نه هنگام اجرا.

```cpp
template <typename T>
std::string describe(const T& value) {
    if constexpr (std::is_integral_v<T>) {
        return "عدد صحیح: " + std::to_string(value);
    } else if constexpr (std::is_floating_point_v<T>) {
        return "عدد اعشاری: " + std::to_string(value);
    } else {
        return "متن: " + std::string(value);
    }
}
```

`if constexpr` شاخه‌های غیرمنطبق را **حذف** می‌کند، پس کد `std::to_string` روی `const char*` هرگز کامپایل نمی‌شود و خطا نمی‌دهد. با `if` معمولی، هر سه شاخه باید برای هر نوع معتبر باشند.

خروجی واقعی:

```
  factorial(6) = 720
  square(12)   = 144
  مربع‌ها: 1 4 9 16
  عدد صحیح: 42
  عدد اعشاری: 2.500000
  متن: سلام
```

---

## ۵. نقشهٔ نسخه‌ها

| نسخه | ویژگی‌های مهم این دوره |
|---|---|
| C++11 | `auto`، range-for، `nullptr`، `override`/`final`، لامبدا، `std::thread`، smart pointer، move semantics، `constexpr` ساده |
| C++14 | `make_unique`، لامبدای جنریک، `constexpr` پیشرفته‌تر |
| C++17 | structured bindings، `string_view`، `optional`/`variant`/`any`، `if constexpr`، `std::filesystem`، `std::scoped_lock` |
| C++20 | `concepts`، ranges، `std::span`، `std::jthread`، `std::format`، four-way comparison (`<=>`) |
| C++23 | `std::expected`، `std::print`، ranges بیشتر |

سرفصل‌های C++20 که در این دوره فقط معرفی می‌شوند:

```cpp
// concepts: محدودکردن قالب با شرط خوانا
template <typename T>
    requires std::integral<T>
T twice(T value) { return value * 2; }

// ranges: ترکیب الگوریتم‌ها بدون begin/end تکراری
auto evens = numbers | std::views::filter([](int n) { return n % 2 == 0; });
```

برای استفاده از آن‌ها `-std=c++20` لازم است؛ نمونه‌های این جلسه عمداً با `-std=c++17` سازگار نوشته شده‌اند تا با بقیهٔ دوره یکسان کامپایل شوند.

---

## ۶. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_structured_bindings.cpp` | `tuple`، `pair`، `map` با structured binding |
| `examples/02_string_view.cpp` | شمارش کلمه و برش رشته بدون کپی |
| `examples/03_constexpr.cpp` | `constexpr`، `static_assert`، `if constexpr` |
| `exercises/exercise_01.cpp` | تمرین: بازنویسی کد قدیمی |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۷. اشتباهات رایج

1. **`auto` به‌جای `auto&`** → کپی ناخواسته؛ در حلقه‌ای روی `vector<string>` هزینه‌بر.
2. **`auto x = vec.size() - 1;`** → نوع بدون علامت؛ با `size() == 0` زیر سرریز می‌رود (همان باگ جلسهٔ ۴۵).
3. **ذخیرهٔ `string_view` از یک رشتهٔ موقت** → dangling و رفتار تعریف‌نشده.
4. **`string_view` بدون `size()` برای دادهٔ غیر متنی** → `string_view` فقط بایت است، نه UTF-8؛ طول «کاراکتر» را نمی‌دهد (فارسی چندبایتی است).
5. **`if constexpr` با شرطی که به پارامتر مقدار وابسته است** → فقط به نوع وابسته باشد؛ وگرنه باید `if` معمولی بنویسید.
6. **`constexpr` روی تابعی که `std::cout` دارد** → در C++17 ممنوع است؛ I/O در زمان کامپایل مجاز نیست.
7. **خواندن `std::tuple` با `std::get<3>` اشتباه** → خطای کامپایل طولانی و ترسناک؛ structured binding خواناتر است.
8. **استفاده از `auto` در امضای تابع عمومی** → نوع قرارداد است؛ صریح بنویسید.
9. **فراموش‌کردن `#include <string_view>`** → خطای «not declared» که به‌نظر عجیب می‌آید.

---

## ۸. بهترین شیوه‌ها

- `const auto&` در حلقه‌ها، `auto` برای تکرارگر و نتیجهٔ تابع.
- `std::string_view` برای پارامتر ورودی رشته‌ای، `const std::string&` وقتی مالکیت/ماندگاری مهم است.
- `constexpr` برای ثابت‌های محاسباتی و `static_assert` برای ثبت فرض‌ها.
- `if constexpr` به‌جای SFINAE و `enable_if` در کد قالبی ساده.
- `override` و `final` را همیشه بنویسید (جلسهٔ ۲۲)؛ کامپایلر اشتباه وراثت را می‌گیرد.
- پیش از استفاده از ویژگی جدید، مطمئن شوید کامپایلر هدف‌تان آن را دارد؛ `__cplusplus` را چاپ کنید.

---

## ۹. خلاصه

- `auto` کد را کوتاه می‌کند، ولی مرجع و `const` را حذف می‌کند؛ مراقب باشید.
- structured bindings خوانایی `map`/`tuple`/`struct` را چند برابر می‌کند.
- `string_view` کپی نمی‌سازد ولی مالک نیست؛ عمر داده را کنترل کنید.
- `constexpr` محاسبه را به کامپایل می‌برد و `static_assert` آن را تضمین می‌کند.
- `if constexpr` شاخه‌های نامعتبر را حذف می‌کند و قالب‌ها را ساده می‌کند.
- C++20 (`concepts`، `ranges`) گام بعدی است؛ در این دوره فقط معرفی می‌شود.

---

## ۱۰. تمرین‌ها

### تمرین ۱ — بازنویسی کد قدیمی (متوسط)

`exercises/exercise_01.cpp` کد سالم ولی C++98 است: تکرارگر صریح، `it->first`، و تابعی که `const std::string&` می‌گیرد.

1. حلقه را با `const auto& [name, score]` بازنویسی کنید.
2. `countVowels` را با `std::string_view` بنویسید.
3. تکرارگر صریح را حذف کنید.

خروجی نسخهٔ ناقص و راه‌حل یکسان است (رفتار عوض نمی‌شود)، ولی کد کوتاه‌تر و بدون کپی می‌شود:

```
  رضا: 20
  سارا: 18
  مهدی: 15
  تعداد واکه در "modern cpp": 2
```

**سؤال:** چرا `countVowels(std::string_view)` برای فراخوانی با `std::string` هیچ تخصیص حافظه‌ای ندارد؟ (پاسخ: `string_view` فقط اشاره‌گر و طول را کپی می‌کند.)

**چالش اضافه:** تابع `firstWord` بنویسید که `std::string_view` برگرداند و روی `"  modern cpp"` (با فاصلهٔ ابتدایی) هم درست کار کند.

---

## ۱۱. قدم بعدی

جلسهٔ بعد ابزارهای استانداردی را کامل می‌کند که در کد روزمره مدام لازم می‌شوند: اندازه‌گیری زمان با `chrono`، «شاید مقداری نباشد» با `optional` و «یکی از چند نوع» با `variant`.
