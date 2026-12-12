# جلسه ۲۲ — Abstract و Sealed

## اهداف یادگیری
- `abstract class` برای کلاس‌های پایهٔ ناقص بسازید
- `abstract` memberها را با `override` پیاده‌سازی کنید
- `sealed` برای جلوگیری از ارث‌بری و override استفاده کنید

## پیش‌نیازها
- جلسهٔ ۲۱

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Abstract Class

کلاسی که نمی‌توان مستقیم `new` کرد — فقط برای ارث‌بری:

```csharp
public abstract class Shape
{
    public string Name { get; set; } = "";
    public abstract double Area();          // بدون بدنه — فرزند حتماً پیاده می‌کند
    public virtual string Describe() => $"{Name} (Area: {Area():F2})";
    public double DoubleArea() => Area() * 2;  // متد معمولی با پیاده‌سازی
}

public class Circle : Shape
{
    public double R { get; set; }
    public override double Area() => Math.PI * R * R;
}
```

```csharp
// var s = new Shape();  // ❌ خطا — abstract نمی‌شود instantiate کرد
var c = new Circle { R = 5, Name = "دایره" };
```

## ۲. abstract در برابر interface

| abstract class | interface |
|---|---|
| state (field) دارد | state ندارد |
| constructor دارد | ندارد |
| یک ارث‌بری | چندتایی |
| متد با بدنه + بدون بدنه | فقط قرارداد (یا default) |

**قاعده:** نیاز به state مشترک یا constructor → abstract؛ فقط capability → interface.

## ۳. Sealed

```csharp
public sealed class SecurityToken { }          // کسی ارث نمی‌برد

public class Base
{
    public virtual void Log() {}
    public void FinalMethod() {}               // sealed method → override نمی‌شود
}

public class Derived : Base
{
    public sealed override void Log() {}       // Derived خودش abstract نیست ولی Log sealed شد
}
```

`sealed override` یعنی: «این متد را بازنویسی کردم ولی دیگر کسی نمی‌تواند».

## ۴. الگوی Template Method

```csharp
public abstract class DataImporter
{
    public void Import()
    {
        var data = ReadData();       // abstract — فرزند پیاده می‌کند
        var cleaned = Clean(data);   // abstract
        Save(cleaned);               // متد معمولی
        Console.WriteLine("انجام شد");
    }
    protected abstract string ReadData();
    protected abstract string Clean(string raw);
    protected virtual void Save(string data) => Console.WriteLine($"Saved: {data}");
}
```

الگوریتم کلی در کلاس پایه، جزئیات در فرزند.

## خطاهای رایج
- `new Shape()` روی abstract → کامپایل نمی‌شود
- فراموش کردن `override` روی abstract member → خطای کامپایل (خوب است)
- sealed را با private اشتباه می‌گیرید — sealed برای ارث‌بری است نه دسترسی

## جمع‌بندی
- `abstract` = کلاس ناقص برای ارث‌بری
- `sealed` = قفل ارث‌بری یا override
- جلسهٔ بعد: Enum و Struct
