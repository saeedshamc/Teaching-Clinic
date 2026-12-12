# جلسه ۴۳ — Parallel و PLINQ

## اهداف یادگیری
- `Parallel.For`, `Parallel.ForEach`, `Parallel.Invoke`
- PLINQ (`AsParallel`) را به‌کار ببرید
- Ordering و partitioning را درک کنید
- Thread safety در parallel را یاد بگیرید

## پیش‌نیازها
- جلسهٔ ۴۲

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Parallel.For

```csharp
// for loop موازی
Parallel.For(0, 100, i =>
{
    Console.WriteLine($"Processing {i} on thread {Thread.CurrentThread.ManagedThreadId}");
});
```

## ۲. Parallel.ForEach

```csharp
var items = Enumerable.Range(0, 100).ToList();
Parallel.ForEach(items, item =>
{
    // پردازش هر item — به‌صورت موازی
    ProcessItem(item);
});
```

## ۳. Parallel.Invoke

```csharp
// اجرای هم‌زمان چند action
Parallel.Invoke(
    () => FetchData(),
    () => ProcessData(),
    () => SaveData()
);
```

## ۴. PLINQ — Parallel LINQ

```csharp
var nums = Enumerable.Range(1, 1000000).ToList();

// sequential
var seqResult = nums.Where(n => n % 2 == 0).Select(n => n * n).Sum();

// parallel
var parResult = nums.AsParallel()
    .Where(n => n % 2 == 0)
    .Select(n => n * n)
    .Sum();
```

## ۵. PLINQ Ordering

```csharp
// AsOrdered — حفظ ترتیب
var ordered = nums.AsParallel().AsOrdered()
    .Where(n => n > 10)
    .Select(n => n * 2)
    .ToList();   // ترتیب حفظ می‌شود

// بدون AsOrdered — ترتیب ممکن است عوض شود
var unordered = nums.AsParallel()
    .Where(n => n > 10)
    .Select(n => n * 2)
    .ToList();   // ترتیب تضمین نشده
```

## ۶. Degree of Parallelism

```csharp
// محدود کردن threadها
var options = new ParallelOptions { MaxDegreeOfParallelism = 4 };
Parallel.For(0, 100, options, i => Process(i));

// یا در PLINQ
nums.AsParallel().WithDegreeOfParallelism(4).Sum(...);
```

## ۷. Thread Safety در Parallel

```csharp
// ❌ بد — race condition
int sum = 0;
Parallel.For(0, 1000, i => sum += i);   // sum ممکن است غلط باشد

// ✅ خوب — Interlocked یا local aggregation
int sum = 0;
Parallel.For(0, 1000, () => 0,   // local sum per thread
    (i, state, local) => local + i,
    local => Interlocked.Add(ref sum, local));   // merge

// یا PLINQ Sum — thread-safe
var result = nums.AsParallel().Sum();   // PLINQ خودش thread-safe است
```

## ۸. When to use

| Sequential | Parallel |
|---|---|
| I/O-bound (async/await) | CPU-bound (hesabani سنگین) |
| overhead کم | overhead partitioning |
| ترتیب مهم | ترتیب مهم (AsOrdered) |
| dependency بین آیتم‌ها | آیتم‌ها مستقل |

## خطاهای رایج
- `sum +=` در Parallel.For → race → local aggregation
- PLINQ برای I/O-bound → overhead اضافی
- `AsParallel` برای لیست کوچک → overhead بیشتر از سود
- فراموش کردن `AsOrdered` وقتی ترتیب مهم است

## جمع‌بندی
- `Parallel.*` برای loop موازی CPU-bound
- `AsParallel` برای LINQ روی دادهٔ بزرگ
- `AsOrdered` برای حفظ ترتیب
- local aggregation برای thread safety
- جلسهٔ بعد: Channels
