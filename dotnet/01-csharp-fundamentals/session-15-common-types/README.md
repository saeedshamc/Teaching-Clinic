# جلسه ۱۵ — انواع متداول

## اهداف یادگیری
- `DateTime`, `TimeSpan`, `DateOnly`, `TimeOnly` را به‌کار ببرید
- `Guid`, `decimal`, `enum` و `Tuple` را بشناسید
- انتخاب نوع دادهٔ مناسب را یاد بگیرید

## پیش‌نیازها
- جلسهٔ ۱۴

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. DateTime و TimeSpan

```csharp
DateTime now = DateTime.Now;                    // محلی
DateTime utc = DateTime.UtcNow;                 // UTC
DateTime today = DateTime.Today;                // بدون ساعت
DateTime d = new DateTime(2025, 3, 15, 14, 30, 0);

TimeSpan ts = TimeSpan.FromHours(2.5);         // 2:30:00
d.Add(ts);                                     // ۱۶:۰۰
Console.WriteLine((d - today).Days);            // اختلاف روز
```

## ۲. DateOnly و TimeOnly (C# 10+)

برای دادهٔ بدون ساعت — ساده‌تر و بدون مشکل timezone:

```csharp
DateOnly birthday = new DateOnly(2000, 5, 20);
TimeOnly alarm = new TimeOnly(7, 30);
Console.WriteLine(birthday.AddDays(30));
```

## ۳. Guid

شناسهٔ یکتای ۱۲۸ بیتی — برای IDهای یکتا:

```csharp
Guid id = Guid.NewGuid();
Console.WriteLine(id);                 // xxxxxxxx-xxxx-...-
Guid parsed = Guid.Parse("...");
Guid empty = Guid.Empty;
```

## ۴. decimal — برای پول

```csharp
decimal price = 19.99m;    // m الزامی است
double d = 19.99;          // خطای گرد کردن: 19.989999...
```

`decimal` برای محاسبات مالی دقیق است — `float`/`double` برای علمی.

## ۵. enum و Tuple

```csharp
enum Status { Active, Pending, Closed }
Status s = Status.Active;
Console.WriteLine((int)s);   // 0

var point = (x: 10, y: 20);  // tuple نام‌دار
var (px, py) = point;        // deconstruction
```

## ۶. انتخاب نوع داده

| نیاز | نوع |
|---|---|
| عدد صحیح | `int` (پیش‌فرض)، `long` برای بزرگ |
| اعشار مالی | `decimal` |
| اعشار علمی | `double` |
| تاریخ | `DateOnly`/`DateTime` |
| ID یکتا | `Guid` |
| متن | `string` |

## خطاهای رایج
- `double` برای پول → خطای گرد کردن → `decimal` استفاده کنید
- `DateTime.Now` در سرور چندمنطقه‌ای → `UtcNow` + تبدیل در کلاینت
- فراموش کردن `m` در decimal literal

## جمع‌بندی
- فاز ۱ (مبانی C#) کامل شد! ✅
- جلسهٔ بعد: فاز ۲ — کلاس و شی‌گرایی
