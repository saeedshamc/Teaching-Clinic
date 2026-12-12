// پاسخ پروژهٔ جلسه ۴۱ — نمونه کدهای اصلاح‌شده

// ❌ BEFORE
// var data = GetDataAsync().Result;  // deadlock risk
// async void Handler() { await Task.Delay(100); }  // exception hidden
// Thread.Sleep(1000);  // blocks thread

// ✅ AFTER
static async Task<string> GetDataAsync() { await Task.Delay(50); return "data"; }

var data = await GetDataAsync();
await Task.Delay(1000);

Console.WriteLine($"Fixed: {data}");

// Benchmark: blocking vs non-blocking
var sw = Stopwatch.StartNew();
await Task.Delay(100);
Console.WriteLine($"Non-blocking 100ms: {sw.ElapsedMilliseconds}ms");

sw.Restart();
Thread.Sleep(100);
Console.WriteLine($"Blocking 100ms: {sw.ElapsedMilliseconds}ms");
