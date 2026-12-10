# جلسه ۵ — متغیرها و انواع داده

## اهداف یادرسی
- انواع دادهٔ داخلی C# را بشناسید
- `var`، ثابت‌ها و تبدیل نوع را یاد بگیرید
- تفاوت Value Type و Reference Type را درک کنید

## پیش‌نیازها
- جلسهٔ ۴

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. انواع عددی

| نوع | اندازه | بازه/دقت | کاربرد |
|---|---|---|---|
| `int` | ۳۲-bit | ±۲.۱ میلیارد | اعداد صحیح |
| `long` | ۶۴-bit | خیلی بزرگ | IDها، timestamp |
| `double` | ۶۴-bit | اعشاری | محاسبات علمی |
| `decimal` | ۱۲۸-bit | ۲۸ رقم اعشار | **پول** |
| `float` | ۳۲-bit | کم‌دقت | گرافیک |
| `byte/sbyte` | ۸-bit | ۰–۲۵۵ | دادهٔ باینری |
| `short/ushort` | ۱۶-bit | | داده‌های کوچک |

```csharp
int age = 30;
long population = 8_000_000_000;
double pi = 3.14159;
decimal price = 19.99m;   // پسوند m برای decimal الزامی است
```

## ۲. انواع دیگر

```csharp
bool isActive = true;
char letter = 'A';            // تک‌کاراکتر، تک‌کوتیشن
dateTime now = DateTime.Now;  // (در جلسهٔ ۱۵ عمیق‌تر)
```

## ۳. `var` و ثابت‌ها

```csharp
var name = "سارا";          // نوع از مقدار استنباط می‌شود
var count = 5;              // int
const double Pi = 3.14159;  // ثابت — compile-time
```

`var` نوع را حدس می‌زند ولی هنوز type-safe است — مقدار بعداً عوض نمی‌شود ولی **نوع** عوض نمی‌شود.

## ۴. تبدیل نوع

```csharp
int a = 42;
double d = a;              // ضمنی — امن
double d2 = 3.9;
int b = (int)d2;           // explicit cast — b = 3 (truncate!)

int parsed = int.Parse("123");
bool ok = int.TryParse("abc", out int result);  // امن — false برمی‌گرداند
```

## ۵. نام‌گذاری

- `camelCase` برای متغیرهای محلی
- `PascalCase` برای کلاس/متد/Property
- `_camelCase` برای فیلدهای private
- `UPPER_SNAKE` برای const

## خطاهای رایج
- `decimal` بدون `m` → خطای کامپایل
- تقسیم `int/int` → اعشار حذف می‌شود → `double` استفاده کنید
- `var` با `null` → نوع مشخص نیست، باید صریح بنویسید

## جمع‌بندی
- برای پول همیشه `decimal`؛ برای بیشتر اعداد `int`/`double`
- `var` برای خوانایی، نه برای پنهان‌کاری نوع
- جلسهٔ بعد: عملگرها
