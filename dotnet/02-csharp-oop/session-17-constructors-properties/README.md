# جلسه ۱۷ — Constructor و Property

## اهداف یادگیری
- Constructorهای مختلف (پیش‌فرض، پارامتردار، chaining) بنویسید
- Auto-property و computed property را بشناسید
- Propertyهای فقط‌خواندنی و init بسازید

## پیش‌نیازها
- جلسهٔ ۱۶

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Constructor

متدی خاص که هنگام `new` اجرا می‌شود — نامش = نام کلاس، بدون return type:

```csharp
public class Person
{
    public string Name { get; }
    public int Age { get; }

    public Person(string name, int age)   // پارامتردار
    {
        Name = name;
        Age = age;
    }
}
var p = new Person("سارا", 25);
```

## ۲. Constructor chaining

```csharp
public Person(string name) : this(name, 0) { }   // this → constructor دیگر
public Person() : this("ناشناس", 0) { }
```

## ۳. Auto-property

```csharp
public string Name { get; set; } = "";      // backing field خودکار
public int Age { get; private set; }        // set خصوصی
public string FullName => $"{First} {Last}"; // computed — بدون ذخیره
```

## ۴. init-only (C# 9)

```csharp
public string Name { get; init; }   // فقط هنگام ساخت قابل تنظیم
var p = new Person { Name = "Ali" };  // OK
// p.Name = "Reza";                    // خطا — init فقط یک‌بار
```

## ۵. Primary constructor (C# 12)

```csharp
public class Person(string name, int age)
{
    public string Name { get; } = name;
    public int Age { get; } = age;
}
// یا capture مستقیم:
public class Person2(string name) { public string Name { get; } = name; }
```

## خطاهای رایج
- تعریف constructor بدون پارامتر وقتی constructor دیگر هست → پیش‌فرض دیگر ساخته نمی‌شود
- `init` را با `set` اشتباه می‌گیرید — init فقط در object initializer
- فراموش کردن `this(...)` chaining

## جمع‌بندی
- Constructor برای مقداردهی اولیهٔ اجباری
- Property برای دسترسی کنترل‌شده
- جلسهٔ بعد: Encapsulation
