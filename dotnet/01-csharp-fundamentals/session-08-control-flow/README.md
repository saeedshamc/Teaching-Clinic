# جلسه ۸ — کنترل جریان

## اهداف یادگیری
- `if/else if/else` و `switch` را به‌کار ببرید
- switch expression و pattern matching را بشناسید
- goto و خطاهای رایج را درک کنید

## پیش‌نیازها
- جلسهٔ ۷

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. if / else

```csharp
int score = 85;
if (score >= 90) Console.WriteLine("عالی");
else if (score >= 70) Console.WriteLine("خوب");
else if (score >= 50) Console.WriteLine("قبول");
else Console.WriteLine("مردود");

// شرط‌های منطقی
if (age >= 18 && hasId) { }
if (age < 18 || !hasId) { }
```

## ۲. switch statement

```csharp
switch (day)
{
    case "شنبه":
    case "یکشنبه":
        Console.WriteLine("تعطیل");
        break;
    case "دوشنبه":
        Console.WriteLine("کاری");
        break;
    default:
        Console.WriteLine("نامشخص");
        break;
}
```

## ۳. switch expression (مدرن)

```csharp
string grade = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F",
};
```

## ۴. Pattern matching

```csharp
object obj = GetData();
switch (obj)
{
    case int i when i > 0:
        Console.WriteLine($"عدد مثبت: {i}");
        break;
    case string s:
        Console.WriteLine($"رشته: {s}");
        break;
    case null:
        Console.WriteLine("null");
        break;
    default:
        Console.WriteLine("نامشخص");
        break;
}
```

## ۵. Ternary و Elvis

```csharp
string label = isActive ? "فعال" : "غیرفعال";
```

## خطاهای رایج
- فراموش کردن `break` در switch → fall-through ناخواسته
- `switch` روی رشته بدون `default`
- شرط‌های پیچیده بدون پرانتز → خوانایی کم

## جمع‌بندی
- `if` برای ۲-۳ شرط؛ `switch` برای چندین مقدار گسسته
- switch expression برای mapping تمیز
- جلسهٔ بعد: حلقه‌ها
