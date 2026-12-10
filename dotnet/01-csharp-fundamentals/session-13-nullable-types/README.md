# جلسه ۱۳ — Nullable Types

## اهداف یادگیری
- `int?` و `Nullable<T>` را بفهمید
- `??`، `??=`, `?.`, `HasValue`, `Value` را به‌کار ببرید
- تفاوت Nullable Value Type با Reference Type را درک کنید

## پیش‌نیازها
- جلسهٔ ۱۲

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Nullable Value Types

Value typeها (`int`, `double`, `bool`, `struct`) نمی‌توانند `null` باشند — مگر با `?`:

```csharp
int? age = null;          // Nullable<int>
int? score = 95;
double? price = null;
bool? flag = true;

// بررسی
if (age.HasValue) Console.WriteLine(age.Value);   // 95
if (score != null) Console.WriteLine(score);       // 95
```

## ۲. الگوهای دسترسی

```csharp
int? maybeNull = null;

int value1 = maybeNull ?? 0;              // null-coalescing
int value2 = maybeNull ?? GetDefault();   // مقدار محاسبه‌شده
maybeNull ??= 42;                          // اگر null بود مقدار بده

int safe = maybeNull.GetValueOrDefault(); // 0 اگر null
int safe2 = maybeNull.GetValueOrDefault(99); // 99 اگر null
```

## ۳. تبدیل به غیر nullable

```csharp
int? n = 42;
int x = n.Value;          // اگر null → InvalidOperationException!
int y = (int)n;           // cast — اگر null → exception
int z = n.GetValueOrDefault();  // امن → 0
```

## ۴. Nullable در متدها

```csharp
static int? FindIndex(int[] arr, int target)
{
    for (int i = 0; i < arr.Length; i++)
        if (arr[i] == target) return i;
    return null;   // پیدا نشد
}

int? idx = FindIndex(new[]{1,2,3}, 99);
Console.WriteLine(idx?.ToString() ?? "not found");
```

## ۵. Nullable Reference Types (NRT) — خلاصه

از C# 8: `string?` یعنی «ممکن است null باشد» — warning کامپایلر اگر بدون چک استفاده شود. در جلسهٔ ۴۶ عمیق می‌شود.

## خطاهای رایج
- `.Value` روی null → runtime exception
- فرض کردن `int?` مثل `int` در محاسبات → باید `.Value` یا `??`
- `HasValue` را فراموش کردن

## جمع‌بندی
- `int?` برای «عدد ممکن است نداشته باشیم»
- همیشه با `??` یا `HasValue` امن دسترسی پیدا کنید
- جلسهٔ بعد: Value در برابر Reference Type
