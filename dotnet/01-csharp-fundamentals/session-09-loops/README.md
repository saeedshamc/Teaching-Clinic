# جلسه ۹ — حلقه‌ها

## اهداف یادگیری
- `for`، `foreach`، `while` و `do-while` را به‌کار ببرید
- `break`، `continue` و `goto` را بشناسید
- تفاوت foreach و for را درک کنید

## پیش‌نیازها
- جلسهٔ ۸

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. for

```csharp
for (int i = 0; i < 10; i++)
    Console.WriteLine(i);

// چند شمارنده
for (int i = 0, j = 10; i < j; i++, j--)
    Console.WriteLine($"{i} ↔ {j}");
```

## ۲. foreach — برای مجموعه‌ها

```csharp
string[] names = { "سارا", "علی", "مریم" };
foreach (var name in names)
    Console.WriteLine(name);

// روی List، Dictionary و هر IEnumerable کار می‌کند
foreach (var (key, value) in dict)  // deconstruction
    Console.WriteLine($"{key}: {value}");
```

**تفاوت:** `foreach` فقط خواندنی است (مگر با ref) و index نمی‌دهد؛ `for` کنترل کامل دارد.

## ۳. while و do-while

```csharp
int n = 0;
while (n < 5) { Console.WriteLine(n); n++; }

do { Console.WriteLine(n); n++; } while (n < 10);  // حداقل یک بار اجرا
```

## ۴. break و continue

```csharp
for (int i = 0; i < 100; i++)
{
    if (i == 50) break;        // خروج کامل
    if (i % 2 == 0) continue;  // رد این iteration
    Console.WriteLine(i);
}
```

## ۵. Nested loops و الگوها

```csharp
// جدول ضرب
for (int i = 1; i <= 10; i++)
{
    for (int j = 1; j <= 10; j++)
        Console.Write($"{i*j}\t");
    Console.WriteLine();
}
```

## خطاهای رایج
- `while` بدون تغییر counter → حلقهٔ بی‌نهایت
- تغییر collection در foreach → `InvalidOperationException`
- `for` با `i <= length` → IndexOutOfRange → `<` استفاده کنید

## جمع‌بندی
- `for` برای index/control؛ `foreach` برای collection
- `break`/`continue` برای کنترل دقیق
- جلسهٔ بعد: متدها
