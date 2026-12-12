// جلسه ۴۳ — Parallel و PLINQ
using System.Diagnostics;

// ۱. Parallel.For
Console.WriteLine("=== Parallel.For ===");
Parallel.For(0, 10, i =>
{
    Console.WriteLine($"  i={i} thread={Thread.CurrentThread.ManagedThreadId}");
    Thread.Sleep(10);
});

// ۲. Parallel.ForEach
Console.WriteLine("\n=== Parallel.ForEach ===");
var items = Enumerable.Range(1, 20).ToList();
var processed = new System.Collections.Concurrent.ConcurrentBag<int>();
Parallel.ForEach(items, item =>
{
    Thread.Sleep(5);
    processed.Add(item * 2);
});
Console.WriteLine($"Processed {processed.Count} items, sample: {processed.OrderBy(x=>x).Take(5)}");

// ۳. PLINQ — Sum
Console.WriteLine("\n=== PLINQ Sum ===");
var nums = Enumerable.Range(1, 1000000).ToList();
var sw = Stopwatch.StartNew();
var seqSum = nums.Where(n => n % 2 == 0).Sum();
sw.Stop();
Console.WriteLine($"Sequential: {seqSum} in {sw.ElapsedMilliseconds}ms");

sw.Restart();
var parSum = nums.AsParallel().Where(n => n % 2 == 0).Sum();
sw.Stop();
Console.WriteLine($"Parallel: {parSum} in {sw.ElapsedMilliseconds}ms");

// ۴. PLINQ WithDegreeOfParallelism
Console.WriteLine("\n=== PLINQ DOP=2 ===");
var limited = nums.AsParallel().WithDegreeOfParallelism(2).Where(n => n % 3 == 0).Count();
Console.WriteLine($"Count divisible by 3: {limited}");

// ۵. AsOrdered vs unordered
Console.WriteLine("\n=== AsOrdered ===");
var ordered = Enumerable.Range(1, 20).AsParallel().AsOrdered()
    .Where(n => n % 2 == 0).Select(n => n * 10).ToList();
Console.WriteLine($"Ordered: {string.Join(", ", ordered)}");

// ۶. Thread safety — local aggregation
Console.WriteLine("\n=== Safe aggregation ===");
int total = 0;
Parallel.For(0, 1000, () => 0,
    (i, state, local) => local + i,
    local => Interlocked.Add(ref total, local));
Console.WriteLine($"Total: {total} (expected {Enumerable.Range(0,1000).Sum()})");
