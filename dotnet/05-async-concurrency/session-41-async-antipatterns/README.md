# جلسه ۴۱ — الگوهای غلط async

## اهداف یادگیری
- `.Result`/`.Wait()` و deadlock را بشناسید
- `async void` خطرات را درک کنید
- blocking call داخل async را پیدا کنید
- best practiceهای async را یاد بگیرید

## پیش‌نیازها
- جلسهٔ ۴۰

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. `.Result` و `.Wait()` — Deadlock

```csharp
// ❌ بد — در UI/ASP.NET deadlock می‌دهد
var result = GetDataAsync().Result;   // thread صبر می‌کند، async منتظر context → deadlock
var result2 = GetDataAsync().Wait();

// ✅ خوب
var result = await GetDataAsync();
```

## ۲. `async void` — Exception پنهان

```csharp
// ❌ بد — خارج از event handler
async void ProcessData() { await Task.Delay(100); throw new Exception("fail"); }
// exception → crash، catch نمی‌شود!

// ✅ خوب
async Task ProcessDataAsync() { await Task.Delay(100); }
await ProcessDataAsync();  // exception اینجا catch می‌شود
```

## ۳. Blocking call داخل async

```csharp
// ❌ بد — Thread.Sleep thread را block می‌کند
async Task BadAsync()
{
    Thread.Sleep(1000);   // thread اشغال!
    await Task.Delay(100);
}

// ✅ خوب
async Task GoodAsync()
{
    await Task.Delay(1000);   // thread آزاد!
    await Task.Delay(100);
}
```

## ۴. `Task.Run` برای async method

```csharp
// ❌ بد — nested async
var result = Task.Run(() => GetDataAsync()).Result;

// ✅ خوب — مستقیم await
var result = await GetDataAsync();
```

## ۵. Forgetting await

```csharp
// ❌ بد — Task برمی‌گردد ولی اجرا نمی‌شود تا await شود
var task = GetDataAsync();   // شروع می‌شود ولی...
// ...کارهای دیگر...
var result = await task;     // حالا صبر می‌کند

// ✅ خوب — await سریع
var result = await GetDataAsync();
```

## ۶. Unnecessary async

```csharp
// ❌ بد — async بدون await
async Task<int> NoAwait() { return 42; }   // warning CS1998

// ✅ خوب — بدون async
Task<int> NoAwait() => Task.FromResult(42);
```

## ۷. Exception handling

```csharp
// ❌ بد — try/catch دور await اشتباه
try
{
    var t = GetDataAsync();   // Task برمی‌گردد
    // اگر GetDataAsync sync throw کند، اینجا catch می‌شود
    // ولی اگر async throw کند، در await می‌شود
}
catch { }

// ✅ خوب
try
{
    var result = await GetDataAsync();   // exception اینجا catch می‌شود
}
catch { }
```

## ۸. ValueTask در برابر Task

```csharp
// ValueTask برای hot path — بدون allocation اگر result sync است
async ValueTask<int> GetFastAsync()
{
    if (cached) return cachedValue;   // sync — بدون Task allocation
    return await SlowOperationAsync();
}
```

## خطاهای رایج
- `.Result`/`.Wait()` → deadlock
- `async void` → exception پنهان
- `Thread.Sleep` در async → block
- `Task.Run` برای I/O-bound → overhead اضافی
- forgetting await → fire and forget ناخواسته

## جمع‌بندی
- همیشه `await`، هرگز `.Result`/`.Wait()`
- `async Task` نه `async void`
- `await Task.Delay` نه `Thread.Sleep`
- جلسهٔ بعد: Thread و Locking
