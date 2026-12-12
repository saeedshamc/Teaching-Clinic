// جلسه ۴۱ — الگوهای غلط async
using System.Diagnostics;

// ۱. .Result — نشان دادن مشکل (در console OK ولی در UI deadlock)
Console.WriteLine("=== .Result (anti-pattern) ===");
var sw = Stopwatch.StartNew();
var result = GetDataAsync().Result;   // بلاک thread
Console.WriteLine($"Result: {result} in {sw.ElapsedMilliseconds}ms");

// ۲. async void — خطرناک
Console.WriteLine("\n=== async void (dangerous) ===");
async void DangerousMethod()
{
    await Task.Delay(10);
    Console.WriteLine("async void executed");
    // throw new Exception("would crash in UI");
}
DangerousMethod();
await Task.Delay(50);   // صبر برای اجرا

// ۳. Thread.Sleep vs Task.Delay
Console.WriteLine("\n=== Thread.Sleep vs Task.Delay ===");
sw.Restart();
await Task.Delay(100);
Console.WriteLine($"Task.Delay: {sw.ElapsedMilliseconds}ms (non-blocking)");

sw.Restart();
Thread.Sleep(100);   // block — فقط برای demo
Console.WriteLine($"Thread.Sleep: {sw.ElapsedMilliseconds}ms (blocking)");

// ۴. Task.Run برای async — nested (bad)
Console.WriteLine("\n=== Task.Run for async (bad) ===");
var nested = Task.Run(() => GetDataAsync()).Result;
Console.WriteLine($"Nested result: {nested}");

// ۵. Forgetting await — fire and forget
Console.WriteLine("\n=== Forgetting await ===");
var task = GetDataAsync();   // شروع می‌شود
Console.WriteLine("Main continues...");
await Task.Delay(200);       // کار دیگر
var forgotten = await task;  // حالا صبر می‌کند
Console.WriteLine($"Forgotten result: {forgotten}");

// ۶. Unnecessary async
static async Task<int> NoAwaitBad()
{
    return 42;   // warning: no await
}
static Task<int> NoAwaitGood() => Task.FromResult(42);

Console.WriteLine($"\nBad: {await NoAwaitBad()}, Good: {await NoAwaitGood()}");

static async Task<int> GetDataAsync()
{
    await Task.Delay(50);
    return 42;
}
