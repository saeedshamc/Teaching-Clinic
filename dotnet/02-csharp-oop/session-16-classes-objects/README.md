# جلسه ۱۶ — کلاس و آبجکت

## اهداف یادگیری
- کلاس را به‌عنوان طرح (blueprint) و آبجکت را به‌عنوان نمونه بشناسید
- فیلد، پراپرتی و متد داخل کلاس تعریف کنید
- namespace و using را درک کنید

## پیش‌نیازها
- فاز ۱ کامل (جلسهٔ ۱۵)

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. کلاس چیست؟

کلاس = قالب. آبجکت = نمونهٔ ساخته‌شده از آن قالب.

```csharp
public class Person
{
    // فیلد (دادهٔ خام)
    public string name;

    // پراپرتی (دسترسی کنترل‌شده)
    public int Age { get; set; }

    // متد
    public void Introduce()
    {
        Console.WriteLine($"من {name} هستم، {Age} سال دارم.");
    }
}

var p = new Person();   // ساخت آبجکت
p.name = "سارا";
p.Age = 25;
p.Introduce();
```

## ۲. فیلد در برابر پراپرتی

| فیلد `public string name;` | پراپرتی `public string Name { get; set; }` |
|---|---|
| دسترسی مستقیم | کنترل روی get/set |
| می‌تواند private باشد | encapsulation بهتر |
| در serializerها مشکل‌ساز | استاندارد مدرن |

```csharp
private int _age;
public int Age
{
    get => _age;
    set => _age = value >= 0 ? value : throw new ArgumentException("سن منفی!");
}
```

## ۳. namespace و using

```csharp
namespace MyApp.Models;

public class Product { ... }
```

```csharp
using MyApp.Models;
var p = new Product();
```

## ۴. چند نمونه از یک کلاس

```csharp
var a = new Person { name = "Ali", Age = 30 };
var b = new Person { name = "Reza", Age = 25 };
// a و b مستقل‌اند — هر کدام روی heap جدا
```

## ۵. اینستنس در برابر static

```csharp
class Counter
{
    public static int Total;          // مشترک بین همهٔ نمونه‌ها
    public int Value;                  // مخصوص هر نمونه
}
```

## خطاهای رایج
- فرض کردن دو آبجکت از یک کلاس به هم لینک‌اند → نیستند، مستقل‌اند
- `public` کردن همهٔ فیلدها → encapsulation را نقض می‌کند
- استفاده از فیلد public به‌جای property

## جمع‌بندی
- کلاس = قالب، آبجکت = نمونه
- Property به‌جای public field
- جلسهٔ بعد: Constructor و Property عمیق‌تر
