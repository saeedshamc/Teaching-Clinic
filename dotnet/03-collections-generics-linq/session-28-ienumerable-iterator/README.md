# جلسه ۲۸ — IEnumerable و Iterator

## اهداف یادگیری
- `IEnumerable<T>` و `IEnumerator<T>` را بفهمید
- `yield return` برای iterator بنویسید
- `yield break` و deferred execution را درک کنید
- `foreach` چه کاری می‌کند را بدانید

## پیش‌نیازها
- جلسهٔ ۲۷

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. IEnumerable و IEnumerator

```csharp
IEnumerable<int> nums = new List<int> { 1, 2, 3 };
// IEnumerable = «می‌توانم یکی‌یکی بدهی»
// IEnumerator = «وضعیت تکرار» — MoveNext(), Current

foreach (var n in nums) Console.WriteLine(n);
// معادل:
var e = nums.GetEnumerator();
while (e.MoveNext()) Console.WriteLine(e.Current);
```

## ۲. Iterator با yield

```csharp
static IEnumerable<int> CountUp(int start, int end)
{
    for (int i = start; i <= end; i++)
        yield return i;      // هر بار yield → مقدار برمی‌گردد و state حفظ می‌شود
}

foreach (var n in CountUp(1, 5)) Console.WriteLine(n);
// 1,2,3,4,5 — بدون ساخت List در حافظه!
```

## ۳. yield break

```csharp
static IEnumerable<int> EvenNumbers(int max)
{
    for (int i = 0; i <= max; i++)
    {
        if (i % 2 != 0) continue;
        yield return i;
        if (i > 100) yield break;   // پایان زودهنگام
    }
}
```

## ۴. Deferred Execution

```csharp
IEnumerable<int> Query()
{
    Console.WriteLine("شروع");
    yield return 1;
    Console.WriteLine("ادامه");
    yield return 2;
}

var q = Query();      // هیچ چیزی اجرا نمی‌شود!
Console.WriteLine("قبل از foreach");
foreach (var x in q) Console.WriteLine($"got {x}");
// "شروع" فقط وقتی foreach شروع شود چاپ می‌شود
```

## ۵. Iteratorهای کاربردی

```csharp
// فیلتر تنبل
static IEnumerable<T> Where<T>(IEnumerable<T> src, Func<T,bool> pred)
{
    foreach (var x in src) if (pred(x)) yield return x;
}

// تولید اعداد فیبوناچی
static IEnumerable<long> Fib()
{
    long a = 0, b = 1;
    while (true) { yield return a; (a, b) = (b, a + b); }
}

// خواندن فایل خط به خط بدون لود کامل
static IEnumerable<string> ReadLines(string path)
{
    using var reader = new StreamReader(path);
    string? line;
    while ((line = reader.ReadLine()) != null) yield return line;
}
```

## ۶. IEnumerable در متدها

```csharp
// پارامتر IEnumerable — تنبل، هر کالکشنی قبول می‌کند
static int Sum(IEnumerable<int> nums) => nums.Sum();

// خروجی IEnumerable — تولید تنبل
static IEnumerable<string> Names() { yield return "Ali"; yield return "Reza"; }
```

## خطاهای رایج
- انتظار اجرای فوری iterator → deferred execution را فراموش می‌کنید
- `yield` داخل try/catch → مجاز نیست (محدودیت iterator)
- برگرداندن `List<T>` به‌جای `IEnumerable<T>` → flexibility کمتر

## جمع‌بندی
- `yield` برای تولید تنبل و حافظه‌کارآمد
- `IEnumerable<T>` برای «فقط enumerate»
- iterator state machine را خود کامپایلر می‌سازد
- جلسهٔ بعد: LINQ
