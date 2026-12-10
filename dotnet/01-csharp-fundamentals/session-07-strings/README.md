# جلسه ۷ — String و StringBuilder

## اهداف یادگیری
- متدهای پرکاربرد string را بشناسید
- String Interpolation، Composite Formatting و Verbatim String را مقایسه کنید
- چرا StringBuilder برای الحاق مکرر بهتر است را درک کنید

## پیش‌نیازها
- جلسهٔ ۶

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. تعاریف رشته

```csharp
string s1 = "hello";              // double quotes
string s2 = "line1\nline2";       // escape sequences
string s3 = @"C:\path\file";      // verbatim — \ واقعی است
string s4 = $$"""raw {expr}""";   // raw string (C# 11)
```

## ۲. String Interpolation

```csharp
string name = "سارا";
int age = 30;
Console.WriteLine($"{name} سنش {age} است");        // ساده
Console.WriteLine($"{name,-10}|{age,5:N0}");       // فرمت + تراز
```

## ۳. متدهای مهم

```csharp
"  hello  ".Trim()              // حذف فاصله
"hello".ToUpper()               // "HELLO"
"HELLO".ToLower()               // "hello"
"hello world".Split(' ')        // ["hello","world"]
"a,b,c".Split(',')
"hello".Contains("ell")         // true
"hello".StartsWith("he")        // true
"file.txt".EndsWith(".txt")     // true
"hello".IndexOf('l')            // 2
"hello".Substring(1, 3)         // "ell"
"hello".Replace('l', 'L')       // "heLLo"
"hello".PadLeft(10, '*')        // "*****hello"
string.Join(", ", arr)          // الحاق با جداکننده
string.Concat(a, b)             // الحاق
```

## ۴. StringBuilder — برای الحاق مکرر

```csharp
var sb = new StringBuilder();
for (int i = 0; i < 1000; i++)
    sb.Append(i).Append(", ");
string result = sb.ToString();
```

رشته‌ها immutable هستند — هر `+` رشتهٔ جدید می‌سازد (O(n²)). StringBuilder برای concatenate مکرر O(n) است.

## ۵. مقایسه و SequenceEqual

```csharp
"abc" == "abc"              // true (محتوا)
"abc".Equals("abc")         // true
string.Equals(a, b, StringComparison.OrdinalIgnoreCase)  // نادیده‌گرفتن حروف بزرگ
```

## خطاهای رایج
- `+` روی رشته در حلقه → کند؛ StringBuilder استفاده کنید
- `Substring` خارج از بازه → `ArgumentOutOfRangeException`
- `Split` بدون پارامتر → بر اساس whitespace

## جمع‌بندی
- برای متن ثابت: string + interpolation
- برای ساخت داینامیک/حلقه: StringBuilder
- جلسهٔ بعد: کنترل جریان
