// جلسه ۴۰ — async/await

// ۱. async method ساده
static async Task<int> FetchDataAsync(string name)
{
    await Task.Delay(100);   // شبیه‌سازی I/O
    Console.WriteLine($"  Fetch {name} done");
    return name.Length;
}

// ۲. چند await متوالی
static async Task<string> ProcessAsync()
{
    var a = await FetchDataAsync("first");
    var b = await FetchDataAsync("second");
    return $"Results: {a}, {b}";
}

Console.WriteLine("=== Sequential awaits ===");
Console.WriteLine(await ProcessAsync());

// ۳. Parallel awaits
Console.WriteLine("\n=== Parallel awaits ===");
var t1 = FetchDataAsync("A");
var t2 = FetchDataAsync("B");
var t3 = FetchDataAsync("C");
await Task.WhenAll(t1, t2, t3);
Console.WriteLine($"All done: {t1.Result}, {t2.Result}, {t3.Result}");

// ۴. File I/O async
Console.WriteLine("\n=== Async file I/O ===");
var path = Path.Combine(Path.GetTempPath(), "async_test.txt");
await File.WriteAllTextAsync(path, "Hello async world");
var content = await File.ReadAllTextAsync(path);
Console.WriteLine($"Read: {content}");

// ۵. Exception در async
static async Task<int> FailingAsync()
{
    await Task.Delay(50);
    throw new InvalidOperationException("async failure");
}
try { await FailingAsync(); }
catch (Exception ex) { Console.WriteLine($"Caught: {ex.Message}"); }

// ۶. Task<T> chain
static async Task<string> ChainAsync()
{
    var num = await Task.Run(() => 42);
    var text = await Task.Run(() => "result");
    return $"{text}: {num}";
}
Console.WriteLine($"\nChain: {await ChainAsync()}");

// ۷. async lambda
Func<Task<int>> asyncLambda = async () => { await Task.Delay(10); return 99; };
Console.WriteLine($"Lambda: {await asyncLambda()}");

File.Delete(path);
