# جلسه ۴۷ — Record و init

## اهداف یادگیری
- `record` برای immutable data
- `record class` در برابر `record struct`
- `with` expression برای copy با تغییر
- `init` accessor

## پیش‌نیازها
- جلسهٔ ۴۶

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Record — Immutable Data

```csharp
public record Person(string Name, int Age);

var p1 = new Person("Ali", 30);
var p2 = new Person("Ali", 30);
Console.WriteLine(p1 == p2);   // true — value equality!
Console.WriteLine(p1.Equals(p2)); // true

// p1.Age = 31;   // ❌ — init only، بعد از ساخت تغییر نمی‌کند
```

## ۲. Record با property

```csharp
public record Person
{
    public string Name { get; init; } = "";
    public int Age { get; init; }
    public string FullName => $"{Name} ({Age})";
}

var p = new Person { Name = "Ali", Age = 30 };
```

## ۳. with Expression — Copy با تغییر

```csharp
var p1 = new Person("Ali", 30);
var p2 = p1 with { Age = 31 };   // کپی با Age جدید

Console.WriteLine($"p1.Age={p1.Age}, p2.Age={p2.Age}");   // 30, 31
Console.WriteLine(p1 == p2);   // false
```

## ۴. record class در برابر record struct

| record class | record struct |
|---|---|
| reference type — heap | value type — stack |
| می‌تواند null باشد | نمی‌تواند null (مگر Nullable) |
| inheritance دارد | ندارد |
| برای modelهای بزرگ | برای دادهٔ کوچک |

```csharp
public record class PersonC(string Name);    // reference
public record struct PointS(int X, int Y);   // value
```

## ۵. positional record

```csharp
public record Person(string Name, int Age);
// معادل:
public record Person
{
    public string Name { get; init; } = Name;
    public int Age { get; init; } = Age;
}
```

## ۶. init فقط در object initializer

```csharp
var p = new Person { Name = "Ali" };   // OK — init در initializer
// p.Name = "Reza";                      // ❌ — بعد از ساخت نمی‌شود
```

## ۷. record در LINQ

```csharp
var people = new[]
{
    new Person("Ali", 30),
    new Person("Reza", 25),
};
var older = people.Where(p => p.Age > 28);
// record equality در GroupBy/Distinct کار می‌کند
```

## ۸. Best Practice

- record برای DTO، modelهای immutable، value objects
- class برای موجودیت‌های mutable با behavior
- `with` برای functional updates
- `init` برای propertyهای set-once

## خطاهای رایج
- `set` به‌جای `init` → mutable می‌شود
- record برای موجودیت با ID → class بهتر است
- `with` را با clone اشتباه می‌گیرید — shallow copy است

## جمع‌بندی
- record برای immutable data با value equality
- `with` برای copy-on-write
- `init` برای set-once property
- جلسهٔ بعد: Pattern Matching
