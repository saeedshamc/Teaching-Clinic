# جلسه ۲۳ — Enum و Struct

## اهداف یادگیری
- `enum` برای مجموعهٔ مقادیر ثابت بسازید
- `[Flags]` برای bitwise enum بنویسید
- `struct` برای value type سبک بسازید
- تفاوت struct و class را درک کنید

## پیش‌نیازها
- جلسهٔ ۲۲ و جلسهٔ ۱۴ (Value vs Reference)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Enum

```csharp
enum Status { Pending, Active, Closed }
enum Color { Red = 1, Green = 2, Blue = 4 }

Status s = Status.Active;
Console.WriteLine((int)s);          // 1
Console.WriteLine(Enum.GetName(typeof(Status), s));  // "Active"
Status parsed = Enum.Parse<Status>("Pending");
```

## ۲. Enum با Flags (bitwise)

```csharp
[Flags]
enum Permissions { Read = 1, Write = 2, Execute = 4, All = Read|Write|Execute }

var p = Permissions.Read | Permissions.Write;   // ترکیب
Console.WriteLine(p.HasFlag(Permissions.Read));  // true
Console.WriteLine(p.HasFlag(Permissions.Execute)); // false
```

## ۳. Enum و switch

```csharp
string Icon(Status s) => s switch
{
    Status.Pending => "⏳",
    Status.Active => "✅",
    Status.Closed => "❌",
    _ => "❓"
};
```

## ۴. Struct

Value type سبک — برای داده‌های کوچک بدون هویت:

```csharp
public struct Point
{
    public int X { get; set; }
    public int Y { get; set; }
    public Point(int x, int y) { X = x; Y = y; }
    public double Distance(Point other) => Math.Sqrt(Math.Pow(X-other.X,2)+Math.Pow(Y-other.Y,2));
}

var p1 = new Point(0, 0);
var p2 = new Point(3, 4);
Console.WriteLine(p1.Distance(p2));   // 5
```

## ۵. struct در برابر class

| struct | class |
|---|---|
| value type — stack | reference type — heap |
| کپی می‌شود | ارجاع می‌شود |
| نمی‌تواند null باشد (مگر Nullable) | می‌تواند null باشد |
| constructor ندارد پیش‌فرض | دارد |
| برای دادهٔ کوچک immutable | برای آبجکت با هویت |

**Best practice:** struct برای داده‌های کوچک و immutable (Point, DateTime, Guid). برای موجودیت‌ها class.

## ۶. readonly struct و record struct

```csharp
public readonly struct Money { public decimal Amount { get; } ... }
public record struct Point2D(int X, int Y);   // C# 10 — value type با برابری خودکار
```

## خطاهای رایج
- struct بزرگ با reference type field → از stack می‌پرد به heap
- mutable struct → رفتار غیرمنتظره در copy
- enum را برای دادهٔ باز استفاده نکنید — ثابت است

## جمع‌بندی
- enum برای مجموعهٔ ثابت، struct برای دادهٔ کوچک
- `[Flags]` برای ترکیب bitwise
- جلسهٔ بعد: Delegate و Event
