using System.Diagnostics;
using System.Runtime;

Console.WriteLine("=== CLR, JIT, GC Demo ===\n");

// CLR info
Console.WriteLine($"CLR Version: {Environment.Version}");
Console.WriteLine($"64-bit process: {Environment.Is64BitProcess}");
Console.WriteLine($"Processor count: {Environment.ProcessorCount}");

// GC info
var gcInfo = GC.GetGCMemoryInfo();
Console.WriteLine($"\nGC Heap Size: {GC.GetTotalMemory(false) / 1024 / 1024} MB");
Console.WriteLine($"GC Generation 0 collections: {GC.CollectionCount(0)}");
Console.WriteLine($"GC Generation 1 collections: {GC.CollectionCount(1)}");
Console.WriteLine($"GC Generation 2 collections: {GC.CollectionCount(2)}");

// Force GC
Console.WriteLine("\nForcing GC...");
GC.Collect();
GC.WaitForPendingFinalizers();
GC.Collect();
Console.WriteLine($"After GC: {GC.GetTotalMemory(false) / 1024 / 1024} MB");

// Memory allocation demo
Console.WriteLine("\n=== Memory Allocation Demo ===");
var sw = Stopwatch.StartNew();
var list = new List<byte[]>();
for (int i = 0; i < 100; i++)
{
    list.Add(new byte[1024 * 1024]); // 1MB each
}
sw.Stop();
Console.WriteLine($"Allocated 100MB in {sw.ElapsedMilliseconds}ms");
Console.WriteLine($"Memory: {GC.GetTotalMemory(false) / 1024 / 1024} MB");

// JIT demo
Console.WriteLine("\n=== JIT Compilation Demo ===");
var methodSw = Stopwatch.StartNew();
for (int i = 0; i < 1000000; i++)
{
    Math.Sqrt(i);
}
methodSw.Stop();
Console.WriteLine($"1M Math.Sqrt calls: {methodSw.ElapsedMilliseconds}ms");

// Value vs Reference types
Console.WriteLine("\n=== Value vs Reference Types ===");
int a = 5, b = a;
b = 10;
Console.WriteLine($"Value types: a={a}, b={b} (independent)");

var list1 = new List<int> { 1, 2, 3 };
var list2 = list1;
list2.Add(4);
Console.WriteLine($"Reference types: list1={string.Join(",", list1)}, list2={string.Join(",", list2)} (shared)");
