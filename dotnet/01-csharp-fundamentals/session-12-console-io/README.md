# جلسه ۱۲ — ورودی و خروجی کنسول

## اهداف یادگیری
- `Console.Write/WriteLine/ReadLine/ReadKey` را به‌کار ببرید
- فرمت‌بندی خروجی و رنگ کنسول را بشناسید
- ورودی امن با TryParse را تمرین کنید

## پیش‌نیازها
- جلسهٔ ۱۱

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. خروجی

```csharp
Console.Write("بدون newline");
Console.WriteLine("با newline");
Console.WriteLine($"مقدار: {value}");           // interpolation
Console.WriteLine("{0} — {1}", a, b);            // composite
Console.WriteLine("{0:N2}", 1234.567);          // فرمت عدد
```

## ۲. فرمت‌های عددی

```csharp
$"{1234.567:N2}"   // 1,234.57  (N = number)
$"{0.75:P0}"       // 75%       (P = percent)
$"{255:X2}"        // FF        (X = hex)
$"{42,10}"         // تراز راست در ۱۰ کاراکتر
$"{"hi",-10}"      // تراز چپ
```

## ۳. ورودی

```csharp
string? name = Console.ReadLine();
ConsoleKeyInfo key = Console.ReadKey(intercept: true);  // بدون echo
char c = Console.ReadKey().KeyChar;
```

## ۴. رنگ کنسول

```csharp
Console.ForegroundColor = ConsoleColor.Green;
Console.BackgroundColor = ConsoleColor.Black;
Console.WriteLine("متن سبز");
Console.ResetColor();

Console.Beep(800, 200);   // صد
```

## ۵. الگوی ورودی امن

```csharp
static int ReadInt(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        if (int.TryParse(Console.ReadLine(), out int n)) return n;
        Console.WriteLine("عدد معتبر وارد کنید!");
    }
}
```

## خطاهای رایج
- `ReadLine()` می‌تواند `null` برگرداند → `!` یا null-check
- `int.Parse` روی ورودی نامعتبر → exception → `TryParse`
- تغییر رنگ و فراموشی `ResetColor`

## جمع‌بندی
- برای برنامه‌های تعاملی: ReadLine + TryParse
- برای منوها: ReadKey
- جلسهٔ بعد: Nullable Types
