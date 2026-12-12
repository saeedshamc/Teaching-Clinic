// جلسه ۳۹ — Task و ThreadPool

// ۱. Task ساده
Console.WriteLine("=== Task.Run ===");
var t1 = Task.Run(() => { Thread.Sleep(100); Console.WriteLine("Task 1 done"); return 42; });
var t2 = Task.Run(() => { Thread.Sleep(200); Console.WriteLine("Task 2 done"); return "hello"; });

// ۲. چند task هم‌زمان
Console.WriteLine("\n=== WhenAll ===");
var tasks = Enumerable.Range(1, 5).Select(i =>
    Task.Run(() => { Thread.Sleep(i * 100); return i * 10; })).ToArray();

var results = await Task.WhenAll(tasks);
Console.WriteLine($"Results: {string.Join(", ", results)}");

// ۳. WhenAny — اولین تمام‌شده
Console.WriteLine("\n=== WhenAny ===");
var fast = Task.Run(() => { Thread.Sleep(50); return "fast"; });
var slow = Task.Run(() => { Thread.Sleep(500); return "slow"; });
var first = await Task.WhenAny(fast, slow);
Console.WriteLine($"First completed: {first.Result}");

// ۴. Task.Delay
Console.WriteLine("\n=== Task.Delay ===");
Console.WriteLine("Before delay");
await Task.Delay(500);
Console.WriteLine("After delay (non-blocking)");

// ۵. Status
var t3 = Task.Run(() => { Thread.Sleep(50); return 99; });
Console.WriteLine($"Status before wait: {t3.Status}");
await t3;
Console.WriteLine($"Status after: {t3.Status}, Result: {t3.Result}");

// ۶. Exception در Task
Console.WriteLine("\n=== Exception ===");
var bad = Task.Run(() => throw new InvalidOperationException("oops"));
try { await bad; }
catch (Exception ex) { Console.WriteLine($"Caught: {ex.GetType().Name} — {ex.Message}"); }

// ۷. Void task
var voidTask = Task.Run(() => Console.WriteLine("Void task executed"));
await voidTask;
