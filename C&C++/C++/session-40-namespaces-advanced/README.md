# جلسهٔ ۴۰ — `namespace` به‌صورت عمیق‌تر

> نام‌ها ابزارند؛ وقتی دو ماژول هر دو `format` دارند، این namespace است که به کامپایلر می‌گوید کدام را می‌خواهید.

---

## اهداف این جلسه

1. namespace تودرتو بنویسید و با سینتکس C++17 (`namespace a::b { }`) کار کنید.
2. `inline namespace` و کاربردش در نسخه‌بندی را بشناسید.
3. تفاوت `using` محدود و `using namespace` را بفهمید و دلیل ممنوعیت دومی در هدر را بیان کنید.
4. با anonymous namespace نام‌ها را در سطح فایل پنهان کنید و آن را با `static` مقایسه کنید.
5. ADL را بشناسید و بدانید چرا `operator<<` داخل namespace نوع کار می‌کند.

---

## ۱. چرا namespace؟

در جلسهٔ ۲ `std` را دیدید: همهٔ نام‌های کتابخانهٔ استاندارد داخل `std` هستند تا با نام‌های شما تصادم نکنند. به‌محض این‌که پروژه بیش از یک ماژول داشته باشد، همین نیاز دوباره پیدا می‌شود:

```cpp
namespace text {
    std::string render(const std::string& value) { return "<" + value + ">"; }
}

namespace logger {
    std::string render(const std::string& value) { return "[" + value + "]"; }
}
```

دو تابع با نام و امضای یکسان، بدون هیچ خطای کامپایل — چون نام کاملشان `text::render` و `logger::render` است. اگر این دو در سطح جهانی تعریف می‌شدند، خطای «redefinition» می‌گرفتید.

خروجی واقعی `01_nested_namespace.cpp`:

```
--- دو ماژول هم‌نام ---
  text::render: <ali>
  logger::render: [ali]
  render با using: <sara>
--- namespace تودرتو ---
  Clinic r7
--- inline namespace ---
  api::endpoint()    : /v2/patients
  api::v1::endpoint(): /v1/patients
  api::v2::endpoint(): /v2/patients
--- ADL ---
  cout << point: (1.5, -2)
```

> نکتهٔ تجربی: اگر namespace را `log` بنامید، GCC هشدار `-Wbuiltin-declaration-mismatch` می‌دهد، چون `log` نام تابع کتابخانهٔ ریاضی C است. اسم‌هایی مثل `log`، `time`، `index` و `y1` با کتابخانهٔ C تعارض دارند؛ `logger` یا `logging` انتخاب بهتری است. همین اتفاق در نسخهٔ اول این فایل افتاد و نام عوض شد.

---

## ۲. namespace تودرتو

دو راه برای نوشتن `app::config::detail`:

```cpp
// سبک قدیمی
namespace app { namespace config { namespace detail { /* ... */ } } }

// C++17
namespace app::config {
    namespace detail { /* ... */ }
}
```

هر دو یک چیز تولید می‌کنند. سینتکس جدید فقط تودرتویی را خواناتر می‌کند:

```cpp
namespace app::config {
    std::string name() { return "Clinic"; }

    namespace detail {
        int revision() { return 7; }
    }
}
```

فراخوانی: `app::config::name()` و `app::config::detail::revision()` — که خروجی `Clinic r7` را ساخت.

اصطلاح مهم: بخش انتهایی نام (`config`) «namespace تعریف‌شده» است و `detail` زیرnamespace آن. `detail` نام متعارفی است برای «پیاده‌سازی داخلی؛ به آن تکیه نکنید».

---

## ۳. `inline namespace` و نسخه‌بندی

```cpp
namespace api {
    namespace v1 {
        std::string endpoint() { return "/v1/patients"; }
    }

    inline namespace v2 {
        std::string endpoint() { return "/v2/patients"; }
    }
}
```

`inline namespace` یعنی: **اعضای آن، انگار اعضای namespace بیرونی هم هستند.** پس `api::endpoint()` مستقیماً به `v2` می‌رسد، ولی `api::v1::endpoint()` هنوز برای کد قدیمی کار می‌کند.

| فراخوانی | نتیجه |
|---|---|
| `api::endpoint()` | `/v2/patients` (نسخهٔ inline) |
| `api::v1::endpoint()` | `/v1/patients` |
| `api::v2::endpoint()` | `/v2/patients` |

کاربرد واقعی: کتابخانه‌ای که نسخهٔ جدید API را پیش‌فرض می‌کند ولی نسخهٔ قبلی را برای سازگاری نگه می‌دارد. تنها یک inline namespace در هر namespace می‌تواند باشد، وگرنه ابهام می‌شود.

---

## ۴. `using` در برابر `using namespace`

```cpp
{
    using text::render;          // یک نام، محدود به همین بلوک
    std::cout << render("sara");
}
// render اینجا دیگر وجود ندارد
```

| شکل | چه چیزی وارد می‌کند | دامنه | توصیه |
|---|---|---|---|
| `using std::cout;` | یک نام | همان بلوک/فایل | ✅ در تابع یا فایل `.cpp` |
| `using namespace std;` | همهٔ نام‌ها | همان بلوک/فایل | ⚠️ فقط در تمرین‌های کوچک |
| `namespace alias = std;` | یک نام مستعار برای فضای نام | همان بلوک/فایل | ✅ جایگزین خوب |
| `using namespace` در هدر | همهٔ نام‌ها، برای **همهٔ** فایل‌هایی که هدر را include کنند | سراسری | ❌ هرگز |

**چرا `using namespace std;` در هدر ممنوع است؟** چون هدر شما را هر فایلی include می‌کند و نمی‌توانید کنترل کنید. آن‌وقت:

```cpp
#include "my_header.h"      // که داخلش using namespace std; دارد
struct count { };           // خطا: با std::count تصادم می‌کند
int distance;               // خطا: با std::distance تصادم می‌کند
```

خطا در فایلی ظاهر می‌شود که هیچ‌وقت `using namespace` ننوشته. این بدترین نوع باگ است: بی‌ربط به کد خودتان.

---

## ۵. anonymous namespace: پنهان‌سازی در سطح فایل

```cpp
namespace {
    int counter = 0;
    int nextId() { return ++counter; }
}
```

هر چیزی داخل namespace بی‌نام، **پیوند داخلی** (internal linkage) دارد: فقط در همین فایل ترجمه دیده می‌شود. اگر فایل دیگری متغیری با همین نام داشته باشد، هیچ تعارضی در لینک رخ نمی‌دهد.

معادل قدیمی C:

```cpp
static int counter = 0;
static int nextId() { return ++counter; }
```

هر دو یک اثر دارند. مزیت anonymous namespace این است که می‌توانید نوع و کلاس هم داخلش بگذارید (که با `static` نمی‌شود).

خروجی واقعی `02_anonymous_namespace.cpp`:

```
--- شناسه در سطح فایل ---
  id: 1
  id: 2
  id: 3
--- دو clean هم‌نام، بدون تداخل ---
  parser::parse: ALI!
  writer::write: <ALI>
--- ابزارهای خصوصی همین فایل ---
  kMaxRetries: 3
  upperLegacy (static): CPP
  counter (فقط در همین فایل): 3
```

نکتهٔ کلیدی در بخش دوم: `parser` و `writer` هر کدام یک `clean` خصوصی دارند، **با نام یکسان و پیاده‌سازی متفاوت**، و هیچ تعارضی نیست. این الگو برای توابع کمکی داخل یک فایل عالی است:

```cpp
namespace parser {
    namespace {
        std::string clean(const std::string& value) { return upper(value); }
    }
    std::string parse(const std::string& value) { return clean(value) + "!"; }
}
```

`clean` نه در هدر اعلام شده و نه از بیرون قابل صدا زدن است — بهترین حالت: «کمترین سطح دسترسی که کار می‌کند».

---

## ۶. ADL — جست‌وجوی وابسته به آرگومان

```cpp
namespace geo {
    struct Point { double x; double y; };
    std::ostream& operator<<(std::ostream& out, const Point& point);
}

std::cout << geo::Point{1.5, -2.0};   // چطور operator<< پیدا شد؟
```

شما `std::operator<<` را صدا زدید، ولی نسخهٔ `geo::operator<<` اجرا شد. دلیلش ADL است: وقتی یک تابع فراخوانی می‌شود، کامپایلر علاوه بر scope معمول، namespaceهای **نوع آرگومان‌ها** را هم جست‌وجو می‌کند. نوع آرگومان دوم `geo::Point` است، پس `geo` جست‌وجو می‌شود.

پیامدهای عملی:

1. `operator<<` و `operator==` را کنار نوع خودش و در همان namespace بنویسید.
2. `std::swap` برای نوع شما از طریق ADL پیدا می‌شود؛ اگر `swap` مخصوصی دارید، در همان namespace تعریف کنید.
3. ADL می‌تواند غافلگیر کند: اگر در namespace شما تابعی هم‌نام با یک تابع استاندارد باشد، ممکن است بی‌آنکه بخواهید انتخاب شود. این یکی از دلایل محبوبیت «فراخوانی کامل و صریح» (`std::move` نه `move`) است.

---

## ۷. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_nested_namespace.cpp` | دو ماژول هم‌نام، namespace تودرتو، `inline namespace`، ADL |
| `examples/02_anonymous_namespace.cpp` | anonymous namespace، `static`، دو `clean` هم‌نام |
| `exercises/exercise_01.cpp` | تمرین: جداسازی دو ماژول هم‌نام |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۸. اشتباهات رایج

1. **`using namespace std;` در هدر** → تصادم نام در فایل‌های دیگران.
2. **`using namespace` در سطح فایل `.cpp` بزرگ** → نام‌های ناخواسته وارد می‌شوند و ابهام‌ها دیر کشف می‌شوند.
3. **بستن namespace با کامنت اشتباه** → `}  // namespace logger` وقتی namespace `text` بوده؛ خواندن کد را خراب می‌کند.
4. **نام‌های تعارض‌دار با کتابخانهٔ C** → `log`، `time`، `index`، `y0`؛ هشدار یا خطا می‌گیرید.
5. **دو `inline namespace` در یک namespace** → ابهام در نام‌های هم‌نام.
6. **انتظار دسترسی به anonymous namespace از فایل دیگر** → پیوند داخلی است؛ خطای لینک.
7. **نوشتن `operator<<` بیرون از namespace نوع** → ADL پیدایش نمی‌کند؛ باید کامل صدا بزنید.
8. **namespace تودرتو با نام‌های تکراری و بدون مستندسازی** → `a::b::c::d` خواندن کد را سخت می‌کند؛ عمق بیش از دو سطح را توجیه کنید.

---

## ۹. بهترین شیوه‌ها

- نام namespace را کوتاه، کوچک‌نویس و یکتا انتخاب کنید (`clinic::net`، `clinic::db`).
- یک namespace ریشه برای پروژه داشته باشید تا با کتابخانه‌های دیگر تصادم نکنید.
- در هدرها هیچ‌وقت `using namespace` ننویسید؛ در بدنهٔ تابع اشکالی ندارد.
- توابع کمکی فایل را در anonymous namespace بگذارید.
- `inline namespace` را فقط برای نسخه‌بندی API استفاده کنید.
- در پایان هر namespace کامنت بگذارید: `}  // namespace text`.
- `operator<<` و مقایسه‌ها را در همان namespace نوع تعریف کنید (ADL).

---

## ۱۰. خلاصه

- namespace نام‌ها را ایزوله می‌کند؛ دو ماژول می‌توانند تابع هم‌نام داشته باشند.
- C++17 نوشتن namespace تودرتو را کوتاه می‌کند: `namespace a::b { }`.
- `inline namespace` اعضایش را در namespace بیرونی هم قابل دسترس می‌کند — ابزار نسخه‌بندی.
- `using` یک نام را وارد می‌کند؛ `using namespace` همه را — و در هدر خطرناک است.
- anonymous namespace = پیوند داخلی؛ جایگزین مدرن `static` در سطح فایل.
- ADL تابع را در namespace نوع آرگومان‌ها پیدا می‌کند؛ به همین دلیل `cout << point` کار می‌کند.

---

## ۱۱. تمرین‌ها

### تمرین ۱ — جداسازی دو ماژول هم‌نام (متوسط)

`exercises/exercise_01.cpp`: دو تابع `format` داریم که یکی مبلغ را و دیگری هزینهٔ ارسال را چاپ می‌کند. باید هر کدام را در namespace خودش بگذارید و در `main` با نام کامل و بعد با `using` محدود صدا بزنید.

خروجی راه‌حل:

```
--- با نام کامل ---
  billing::format : مبلغ: 1250 تومان
  shipping::format: هزینهٔ ارسال: 1250 تومان
--- با using محدود ---
  فقط billing: مبلغ: 900 تومان
  بعد از بلوک، format دیگر بدون نام کامل در دسترس نیست.
```

سه نکته:

1. `using billing::format;` فقط همان یک نام را وارد می‌کند — نه `billing::amount` یا هر چیز دیگر.
2. بلوک `{ }` دور `using` نشان می‌دهد دامنه چقدر کوچک می‌تواند باشد.
3. اگر `using namespace billing; using namespace shipping;` می‌نوشتید، `format(900)` مبهم می‌شد و کامپایل نمی‌شد.

راه‌حل: `exercises/exercise_01_solution.cpp`

---

## ۱۲. قدم بعدی

جلسهٔ ۴۱ دربارهٔ **const-correctness** است: چرا `const` روی متد نوشتن یا ننوشتنش تفاوت طراحی است، `mutable` چه زمانی مجاز است، و چطور `const&` جلوی کپی‌های پنهان و گران را می‌گیرد.
