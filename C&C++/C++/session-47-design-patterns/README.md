# جلسهٔ ۴۷ — الگوهای طراحی (Singleton، Factory، Strategy)

> الگوی طراحی دستور پخت نیست؛ نامی است برای یک راه‌حل تکرارشونده. وقتی اسمش را می‌دانید، لازم نیست هر بار از صفر فکر کنید — و مهم‌تر از آن، می‌دانید چه هزینه‌ای دارد.

---

## اهداف این جلسه

1. Singleton را با سبک Meyers بنویسید و بدانید چرا حالت سراسری (global state) خطرناک است.
2. با Factory شیء بسازید بدون اینکه کد مصرف‌کننده نوع دقیق را بداند.
3. با Strategy رفتار را در زمان اجرا عوض کنید — یک بار با اینترفیس، یک بار با `std::function`.
4. Dependency Injection ساده را بشناسید و بفهمید چرا تست‌پذیری را بالا می‌برد.

---

## ۱. الگوی طراحی چیست؟

الگو، کد آماده نیست؛ یک **راه‌حل نام‌دار برای یک مشکل تکرارشوندهٔ طراحی** است. سه الگوی این جلسه هر سه یک هدف دارند: جدا کردن «چه کاری» از «چطور» و «چه کسی».

| الگو | مشکل | راه‌حل |
|---|---|---|
| Singleton | فقط یک نمونه باید وجود داشته باشد (لاگ، تنظیمات) | دسترسی کنترل‌شده به یک نمونهٔ یکتا |
| Factory | مصرف‌کننده نباید بداند کدام کلاس ساخته می‌شود | یک تابع که ساخت را انجام می‌دهد |
| Strategy | الگوریتم باید در زمان اجرا عوض شود | رفتار در یک شیء/تابع جداگانه |

---

## ۲. Singleton

`examples/01_singleton.cpp`:

```cpp
class Logger {
public:
    static Logger& instance() {
        static Logger logger;   // از C++11 ساختش thread-safe است
        return logger;
    }

    void log(const std::string& message) { lines_.push_back(message); }

    Logger(const Logger&) = delete;
    Logger& operator=(const Logger&) = delete;

private:
    Logger() = default;
    std::vector<std::string> lines_;
};
```

سه نکتهٔ کلیدی:

1. **سازنده `private` است** → هیچ‌کس نمی‌تواند `Logger l;` بنویسد.
2. **کپی حذف شده** → نمی‌توان نمونهٔ دومی ساخت.
3. **`static` محلی در تابع** → اولین فراخوانی می‌سازد، بقیه همان را می‌گیرند. استاندارد C++11 به بعد تضمین می‌کند این ساخت **thread-safe** است، پس برخلاف الگوی قدیمی «double-checked locking» نیازی به قفل دستی نیست.

خروجی واقعی:

```
  همان شیء است: بله
  [log] کار اول انجام شد
  [log] کار دوم انجام شد
  تعداد خطوط: 2
```

### چرا Singleton بحث‌برانگیز است؟

| مزیت | هزینه |
|---|---|
| دسترسی ساده از همه‌جا | همان «متغیر سراسری» با لباس رسمی؛ وابستگی‌های پنهان |
| فقط یک نمونه | تست سخت: نمی‌توانید در هر تست یک نسخهٔ تازه بدهید |
| ساخت تنبل (lazy) | ترتیب تخریب در پایان برنامه مبهم است |

به‌جای Singleton در کد واقعی، اغلب بهتر است شیء را از بیرون تزریق کنید (بخش ۴). اگر واقعاً یکتایی لازم است (مثلاً یک اتصال سخت‌افزاری)، Singleton قابل قبول است؛ اگر فقط «راحت بود»، معمولاً بدهی طراحی است.

---

## ۳. Factory

`examples/02_factory.cpp` — کارخانه تنها جایی است که می‌داند کدام کلاس ساخته می‌شود:

```cpp
std::unique_ptr<Shape> create(const std::string& kind, double size) const {
    if (kind == "circle") {
        return std::make_unique<Circle>(size);
    }
    if (kind == "square") {
        return std::make_unique<Square>(size);
    }
    return nullptr;
}
```

و مصرف‌کننده:

```cpp
const std::unique_ptr<Shape> shape = factory.create(request.kind, request.size);
if (!shape) { /* نوع ناشناخته */ }
```

خروجی واقعی:

```
  دایره با مساحت 12.5664
  مربع با مساحت 9
  نوع ناشناخته: triangle
```

سه درس:

1. **`unique_ptr` برمی‌گردانیم، نه `Shape*`** → مالکیت صریح و بدون `delete` دستی (جلسهٔ ۳۶).
2. **`make_unique` به‌جای `new`** → اگر استثنا پرتاب شود، نشتی نداریم.
3. **کارخانه می‌تواند `nullptr` بدهد** → مصرف‌کننده باید بررسی کند. اگر این را دوست ندارید، `std::optional<std::unique_ptr<Shape>>` یا استثنا (جلسهٔ ۲۶) گزینه‌های بهتری‌اند.

### گسترش با جدول سازنده

با `std::function` می‌توانید رشته به سازنده نگاشت کنید و کارخانه را بدون `if` زنجیره‌ای گسترش دهید:

```cpp
std::map<std::string, std::function<std::unique_ptr<Shape>(double)>> registry;
registry["circle"] = [](double size) { return std::make_unique<Circle>(size); };
```

این همان ایدهٔ Factory Registry است: افزودن نوع جدید بدون دست‌زدن به کد کارخانه.

---

## ۴. Strategy و Dependency Injection

دو راه برای «رفتار قابل تعویض»:

**الف) با اینترفیس (کلاسیک)** — یک کلاس پایهٔ انتزاعی `IPricing` و چند پیاده‌سازی. مناسب وقتی رفتار حالت و دادهٔ خودش را دارد.

**ب) با `std::function` (مدرن)** — مناسب وقتی رفتار فقط یک تابع است. این چیزی است که `examples/03_strategy.cpp` نشان می‌دهد:

```cpp
using PriceStrategy = std::function<double(double)>;

class Checkout {
public:
    explicit Checkout(PriceStrategy strategy) : strategy_(std::move(strategy)) {}
    void setStrategy(PriceStrategy strategy) { strategy_ = std::move(strategy); }
    double finalPrice(double amount) const { return strategy_(amount); }

private:
    PriceStrategy strategy_;
};
```

```cpp
Checkout checkout(normalPrice);
checkout.setStrategy([](double price) { return price * 0.9; });
```

خروجی واقعی:

```
  بدون تخفیف: 200000
  تخفیف ۱۰٪: 180000
  مشتری ویژه: 155000
```

مزیت: هیچ `if/else` زنجیره‌ای برای نوع تخفیف ندارید. اضافه‌کردن «تخفیف نوروزی» یعنی نوشتن یک تابع جدید، نه ویرایش `Checkout`.

**Dependency Injection** همان ایده در سطح کل برنامه است: `Checkout` استراتژی را **از بیرون** می‌گیرد، به‌جای اینکه خودش بسازد. نتیجه:

```cpp
Checkout real(realPriceGateway);     // در برنامهٔ واقعی
Checkout fake([](double a) { return a; }); // در تست
```

اگر `Checkout` خودش `Logger::instance()` یا یک اتصال شبکه می‌ساخت، تستش تقریباً غیرممکن بود.

---

## ۵. جدول انتخاب

| نیاز | ابزار |
|---|---|
| یک نمونهٔ سراسری با دسترسی کنترل‌شده | Singleton (با احتیاط) |
| ساخت شیء از نوعی که در زمان اجرا معلوم می‌شود | Factory |
| ساخت خانواده‌ای از اشیاء مرتبط | Abstract Factory |
| تعویض الگوریتم در زمان اجرا | Strategy |
| یک تابع سادهٔ قابل تعویض | `std::function` + لامبدا |
| جدا کردن وابستگی برای تست | Dependency Injection |

---

## ۶. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_singleton.cpp` | Singleton به سبک Meyers، حذف کپی |
| `examples/02_factory.cpp` | Factory با `unique_ptr` و `make_unique` |
| `examples/03_strategy.cpp` | Strategy با `std::function` |
| `exercises/exercise_01.cpp` | تمرین: کارخانهٔ شکل‌ها |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۷. اشتباهات رایج

1. **Singleton برای هر چیزی** → وابستگی‌های پنهان و تست‌نشدنی. اول تزریق را امتحان کنید.
2. **`static` سراسری به‌جای Singleton** → ترتیب ساخت بین واحدهای ترجمه تعریف‌نشده است؛ `static` محلی در تابع این مشکل را ندارد.
3. **بازگرداندن `Shape*` خام از کارخانه** → چه کسی `delete` کند؟ `unique_ptr` بدهید.
4. **برگرداندن `Shape` با مقدار از کارخانه** → برش شیء (object slicing، جلسهٔ ۲۲). همیشه `unique_ptr`/`shared_ptr` یا مرجع.
5. **`new` داخل کارخانه بدون `unique_ptr`** → با اولین استثنا نشتی.
6. **گرفتن `std::function` با مقدار و کپی‌های زیاد** → `std::move` و `const&` استفاده کنید.
7. **`std::function` خالی را صدا زدن** → `std::bad_function_call`. قبلش بررسی کنید یا همیشه مقدار پیش‌فرض بدهید.
8. **`switch` روی رشته برای انتخاب نوع** → جدول کارخانه (registry) خواناتر و قابل‌گسترش‌تر است.
9. **انتظار thread-safety از Singleton** → خودِ نمونه thread-safe ساخته می‌شود، ولی متدهایش نیستند؛ `lines_.push_back` از دو نخ همزمان داده را خراب می‌کند (جلسهٔ ۴۶).

---

## ۸. بهترین شیوه‌ها

- Singleton را آخرین گزینه نگه دارید؛ تزریق وابستگی را اول امتحان کنید.
- کارخانه را کوچک و متمرکز نگه دارید؛ فقط ساخت، نه منطق کسب‌وکار.
- از `unique_ptr` + `make_unique` استفاده کنید و مالکیت را در امضای تابع صریح کنید.
- برای رفتارهای تک‌تابعی `std::function`، برای رفتارهای دارای حالت اینترفیس.
- وابستگی‌ها را در سازنده بگیرید (constructor injection) و `const&` یا `std::move` کنید.
- الگو را وقتی اضافه کنید که درد واقعی دارید، نه برای «حرفه‌ای به‌نظر رسیدن».

---

## ۹. خلاصه

- Singleton یک نمونهٔ یکتا با دسترسی کنترل‌شده می‌دهد؛ `static` محلی در تابع، ساده و thread-safe است.
- Factory ساخت را از مصرف‌کننده جدا می‌کند و `unique_ptr` مالکیت را روشن می‌کند.
- Strategy رفتار را قابل تعویض می‌کند؛ `std::function` کوتاه‌ترین راه برای رفتارهای تک‌تابعی است.
- Dependency Injection همان ایده در سطح معماری است و تست‌پذیری را ممکن می‌کند.
- هیچ الگویی «رایگان» نیست؛ هر کدام یک لایهٔ غیرمستقیم اضافه می‌کند.

---

## ۱۰. تمرین‌ها

### تمرین ۱ — کارخانهٔ شکل‌ها (متوسط)

`exercises/exercise_01.cpp` یک `Triangle` دارد که مساحتش صفر برمی‌گردد و کارخانه آن را نمی‌شناسد. خروجی فعلی:

```
  دایره: 113.097
  نوع ناشناخته: triangle
```

دو TODO را کامل کنید:

1. مساحت مثلث: `base × height / 2`.
2. شاخهٔ `"triangle"` در `ShapeFactory`.

خروجی راه‌حل:

```
  دایره: 113.097
  مثلث: 12
```

مساحت مثلث با قاعدهٔ ۶ و ارتفاع ۴ برابر ۱۲ است. اگر ۲۴ گرفتید، تقسیم بر ۲ را جا انداخته‌اید؛ اگر ۳ گرفتید، جای قاعده و ارتفاع را عوض کرده‌اید.

**چالش اضافه:** کارخانه را با `std::map<std::string, std::function<...>>` بازنویسی کنید تا افزودن نوع جدید نیازی به ویرایش `create` نداشته باشد.

---

## ۱۱. قدم بعدی

الگوها به شما ساختار می‌دهند. جلسهٔ بعد سراغ خودِ زبان می‌رود: ویژگی‌هایی از C++11 تا C++20 که همین کد را کوتاه‌تر، امن‌تر و خواناتر می‌کنند.
