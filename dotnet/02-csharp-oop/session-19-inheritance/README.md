# جلسه ۱۹ — ارث‌بری (Inheritance)

## اهداف یادرسی
- `: BaseClass` برای ارث‌بری بنویسید
- `base` برای دسترسی به constructor و متد والد
- `virtual`/`override` را درک کنید

## پیش‌نیازها
- جلسهٔ ۱۸

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. ارث‌بری ساده

```csharp
public class Animal
{
    public string Name { get; set; } = "";
    public void Eat() => Console.WriteLine($"{Name} خورد");
}

public class Dog : Animal          // Dog از Animal ارث می‌برد
{
    public void Bark() => Console.WriteLine($"{Name} واق‌واق کرد");
}

var d = new Dog { Name = "گلدی" };
d.Eat();   // از والد
d.Bark();  // خودش
```

## ۲. Constructor والد

```csharp
public class Animal
{
    public Animal(string name) => Name = name;
    public string Name { get; }
}
public class Dog : Animal
{
    public Dog(string name) : base(name) { }   // base → constructor والد
}
```

اگر والد constructor پارامتردار داشته باشد، فرزند **باید** آن را صدا بزند.

## ۳. `new` در برابر `override`

```csharp
public class Shape
{
    public virtual double Area() => 0;   // قابل بازنویسی
    public double Perimeter() => 0;      // غیرقابل — hide می‌شود با new
}

public class Circle : Shape
{
    public double Radius { get; set; }
    public override double Area() => Math.PI * Radius * Radius;  // جایگزین
}
```

- `virtual` در والد + `override` در فرزند → dynamic dispatch (در جلسهٔ ۲۰)
- `new` → متد جدید جداگانه؛ فراخوانی از نوع والد، متد والد را می‌زند

## ۴. سطوح دسترسی در ارث‌بری

- `private` → فرزند دسترسی ندارد
- `protected` → فرزند دسترسی دارد
- `public`/`protected internal` → همه

## ۵. `sealed` — جلوگیری از ارث‌بری بیشتر

```csharp
public sealed class FinalClass { }    // کسی نمی‌تواند ارث ببرد
public class Base { public virtual void M() {} }
public sealed class Derived : Base { public override void M() {} }
```

## خطاهای رایج
- فراموش کردن `base(...)` وقتی والد constructor دارد
- `override` بدون `virtual` در والد → خطای کامپایل
- چند ارث‌بری → C# اجازه نمی‌دهد (فقط interface)

## جمع‌بندی
- `class Child : Parent` برای ارث‌بری
- `base` برای constructor/متد والد
- `virtual`/`override` برای بازنویسی رفتاری
- جلسهٔ بعد: چندریختی
