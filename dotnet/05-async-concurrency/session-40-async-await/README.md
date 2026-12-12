# جلسه ۴۰ — async/await

## اهداف یادگیری
- `async`/`await` برای non-blocking I/O
- `Task<T>` با await
- `ConfigureAwait`, `ValueTask` را بشناسید
- async method signature rules

## پیش‌نیازها
- جلسهٔ ۳۹

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. async/await — Non-blocking I/O

```csharp
// blocking — thread را اشغال می‌کند
var data = File.ReadAllText("big.txt");   // thread صبر می‌کند

// async — thread آزاد می‌شود برای کار دیگر
var data = await File.ReadAllTextAsync("big.txt");
```

## ۲. async Method

```csharp
static async Task<int> FetchDataAsync(string url)
{
    await Task.Delay(100);           // شبیه‌سازی I/O
    return 42;
}

static async Task<string> FetchNameAsync()
{
    var result = await FetchDataAsync("http://...");
    return $"Data: {result}";
}

// top-level
var name = await FetchNameAsync();
Console.WriteLine(name);
```

## ۳. Task<T> در برابر Task

```csharp
async Task DoWork() { }              // بدون خروجی
async Task<int> GetNumber() => 42;   // با خروجی
async ValueTask<int> GetFast() => 42; // سبک‌تر برای hot path
```

## ۴. چند await متوالی

```csharp
async Task ProcessAsync()
{
    var a = await GetA();      // صبر برای A
    var b = await GetB(a);     // صبر برای B (به A وابسته)
    var c = await GetC();      // موازی با B؟ نه — sequential
    // برای parallel:
    var t1 = GetA();
    var t2 = GetC();
    await Task.WhenAll(t1, t2);
}
```

## ۵. async void — فقط برای event handler

```csharp
// async void — fire and forget، exception catch نمی‌شود!
async void OnButtonClick() { await Task.Delay(100); }

// برای همه‌جا: async Task
async Task OnButtonClickAsync() { await Task.Delay(100); }
```

## ۶. ConfigureAwait(false)

```csharp
// در library — برای جلوگیری از deadlock در UI context
var data = await File.ReadAllTextAsync(path).ConfigureAwait(false);
// در ASP.NET Core / console — معمولاً لازم نیست
```

## ۷. CancellationToken

```csharp
async Task DownloadAsync(string url, CancellationToken ct)
{
    ct.ThrowIfCancellationRequested();
    var data = await http.GetStringAsync(url, ct);
    ct.ThrowIfCancellationRequested();
    // process
}
```

## ۸. Progress reporting

```csharp
async Task<int> ProcessWithProgress(IProgress<int> progress)
{
    for (int i = 0; i < 100; i++)
    {
        await Task.Delay(10);
        progress?.Report(i);
    }
    return 100;
}
```

## خطاهای رایج
- `async void` خارج از event handler → exception پنهان
- فراموش کردن `await` → Task برمی‌گردد ولی اجرا نمی‌شود
- `.Result` یا `.Wait()` → deadlock
- `async` روی متد void → باید Task/Task<T> باشد
- blocking call داخل async (`Thread.Sleep`) → thread را block می‌کند → `await Task.Delay`

## جمع‌بندی
- `await` برای non-blocking I/O
- `async Task` برای متدهای async
- `Task.WhenAll` برای parallel
- جلسهٔ بعد: الگوهای غلط async
