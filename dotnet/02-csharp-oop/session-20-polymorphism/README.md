# جلسه ۲۰ — Polymorphism (چندریختی)

## اهداف یادگیری
-compile-time در برابر runtime type را بفهمید
- `is` و `as` برای downcasting به‌کار ببرید
- method hiding با `new` را درک کنید
- چرا polymorphism قدرتمند است را ببینید

## پیش‌نیازها
- جلسهٔ ۱۹

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Upcasting و Downcasting

```csharp
Dog dog = new Dog("گلدی");
Animal a = dog;              // upcasting — همیشه امن
Dog d2 = (Dog)a;             // downcasting — باید مطمئن باشید

bool isDog = a is Dog;       // pattern check
Dog? maybeDog = a as Dog;    // null اگر Dog نباشد
if (a is Dog dd) { ... }     // pattern matching — امن‌ترین
```

## ۲. Compile-time در برابر Runtime

```csharp
Animal a = new Dog("گلدی");
a.Speak();                   // Dog.Speak — runtime dispatch!

// ولی overload بر اساس compile-time:
void Handle(Animal x) => Console.WriteLine("Animal");
void Handle(Dog x) => Console.WriteLine("Dog");
Animal a2 = new Dog();
Handle(a2);                  // "Animal" — چون نوع متغیر Animal است
Handle(new Dog());           // "Dog"
```

## ۳. Method hiding با `new`

```csharp
class Base { public void Show() => Console.WriteLine("Base"); }
class Derived : Base { public new void Show() => Console.WriteLine("Derived"); }

Base b = new Derived();
b.Show();                    // "Base" — متد والد صدا زده می‌شود!
Derived d = new Derived();
d.Show();                    // "Derived"
```

`new` متد جدید می‌سازد؛ `override` جایگزین می‌کند. برای polymorphism واقعی از `virtual`/`override` استفاده کنید.

## ۴. `abstract` به‌جای `virtual` (پیش‌نمایش)

```csharp
abstract class Shape { public abstract double Area(); }
// هیچ پیاده‌سازی — فرزند حتماً باید override کند
```

## ۵. مثال کاربردی —پردازش اعلان‌ها

```csharp
void Process(Notification n)
{
    // n می‌تواند هر زیرکلاسی باشد — کد یکسان، رفتار متفاوت
    n.Send();
}

Process(new EmailNotification());   // Email می‌فرستد
Process(new SmsNotification());     // SMS می‌فرستد
// بدون polymorphism باید if/else روی نوع بنویسید — بد
```

## خطاهای رایج
- `(Dog)a` بدون چک → `InvalidCastException` اگر Dog نباشد → `as` یا `is`
- `new` به‌جای `override` → polymorphism کار نمی‌کند
- فرض کردن overload مثل override → overload compile-time است

## جمع‌بندی
- Polymorphism = یک interface، چند پیاده‌سازی
- `virtual`/`override` برای رفتار قابل‌جایگزین
- `is`/`as` برای downcasting امن
- جلسهٔ بعد: Interface
