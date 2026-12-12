# جلسه ۲۱ — Interface

## اهداف یادگیری
- `interface` را به‌عنوان قرارداد بشناسید
- چند interface روی یک کلاس پیاده‌سازی کنید
- default interface method و sealed interface را درک کنید

## پیش‌نیازها
- جلسهٔ ۲۰

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Interface چیست؟

قرارداد: «چه کارهایی باید انجام شود» — بدون «چطور».

```csharp
public interface IShape
{
    double Area();
    double Perimeter();
}

public class Circle : IShape
{
    public double R { get; set; }
    public double Area() => Math.PI * R * R;
    public double Perimeter() => 2 * Math.PI * R;
}
```

کلاس می‌تواند **چند** interface را پیاده‌سازی کند (برخلاف ارث‌بری کلاس):

```csharp
public class Rectangle : IShape, IPrintable, ICloneable { ... }
```

## ۲. Interface در برابر Abstract Class

| Interface | Abstract Class |
|---|---|
| فقط قرارداد | قرارداد + پیاده‌سازی |
| چندتایی | تکی |
| همه memberها public | هر سطح دسترسی |
| بدون state (field) | field و constructor دارد |
| C# 8+: default impl | همیشه constructor |

**قاعده:** «is-a» و نیاز به state → abstract class؛ «can-do» و قابلیت‌ها → interface.

## ۳. الگوی IEnumerable/IComparable

```csharp
public interface IComparable<T> { int CompareTo(T? other); }
public interface IEnumerable<T> { IEnumerator<T> GetEnumerator(); }
```

کلاس‌های Collection در .NET این interfaceها را پیاده‌سازی می‌کنند.

## ۴. Default Interface Methods (C# 8)

```csharp
public interface ILogger
{
    void Log(string msg);
    void LogError(string msg) => Log($"ERROR: {msg}");   // پیش‌فرض
}
```

کلاس فقط `Log` را پیاده‌سازی می‌کند؛ `LogError` خودکار کار می‌کند.

## ۵. Interface و DI (پیش‌نمایش ASP.NET)

```csharp
public interface IRepository { ... }
public class SqlRepository : IRepository { ... }
// در ASP.NET: services.AddScoped<IRepository, SqlRepository>();
// تست آسان: Mock<IRepository> جایگزین می‌شود
```

## خطاهای رایج
- interface با state (field) → غیرممکن، فقط property بدون body یا default
- فرض کردن interface = inheritance → interface برای capability است
- پیاده‌سازی ناقص member → خطای کامپایل واضح می‌دهد (خوب است!)

## جمع‌بندی
- Interface = قرارداد قابلیت
- کلاس می‌تواند چند interface داشته باشد
- برای polymorphism بدون coupling محکم استفاده کنید
- جلسهٔ بعد: Abstract و Sealed
