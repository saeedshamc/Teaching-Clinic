// جلسه ۲۸ — IEnumerable و Iterator

// ۱. Iterator ساده
Console.WriteLine("=== CountUp ===");
foreach (var n in CountUp(1, 5)) Console.Write($"{n} ");
Console.WriteLine();

// ۲. yield break
Console.WriteLine("=== EvenNumbers ===");
foreach (var n in EvenNumbers(20)) Console.Write($"{n} ");
Console.WriteLine();

// ۳. Deferred execution
Console.WriteLine("=== Deferred ===");
var q = LazyNumbers();
Console.WriteLine("قبل از foreach — هنوز چیزی اجرا نشده");
foreach (var x in q) Console.WriteLine($"  got {x}");

// ۴. Fibonacci — بی‌نهایت ولی تنبل
Console.WriteLine("=== Fib (first 10) ===");
foreach (var f in Fib().Take(10)) Console.Write($"{f} ");
Console.WriteLine();

// ۵. Custom Where
Console.WriteLine("=== Custom Where ===");
var nums = new[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
foreach (var n in MyWhere(nums, x => x % 3 == 0)) Console.Write($"{n} ");
Console.WriteLine();

static IEnumerable<int> CountUp(int start, int end)
{
    for (int i = start; i <= end; i++) yield return i;
}

static IEnumerable<int> EvenNumbers(int max)
{
    for (int i = 0; i <= max; i++)
    {
        if (i % 2 == 0) yield return i;
        if (i > 15) yield break;
    }
}

static IEnumerable<int> LazyNumbers()
{
    Console.WriteLine("  [iterator started]");
    yield return 1;
    Console.WriteLine("  [after first yield]");
    yield return 2;
    Console.WriteLine("  [after second yield]");
}

static IEnumerable<long> Fib()
{
    long a = 0, b = 1;
    while (true) { yield return a; (a, b) = (b, a + b); }
}

static IEnumerable<T> MyWhere<T>(IEnumerable<T> src, Func<T, bool> pred)
{
    foreach (var x in src) if (pred(x)) yield return x;
}
