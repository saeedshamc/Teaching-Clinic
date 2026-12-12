# جلسه ۴۵ — CancellationToken

## اهداف یادگیری
- `CancellationTokenSource` و `CancellationToken`
- `ThrowIfCancellationRequested` و `IsCancellationRequested`
- cooperative cancellation را پیاده‌سازی کنید
- cancellation در async و Task

## پیش‌نیازها
- جلسهٔ ۴۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. CancellationTokenSource

```csharp
var cts = new CancellationTokenSource();
CancellationToken ct = cts.Token;

// درخواست لغو
cts.Cancel();
// یا بعد از timeout
cts.CancelAfter(TimeSpan.FromSeconds(5));
```

## ۲. Cooperative Cancellation

```csharp
async Task DownloadAsync(string url, CancellationToken ct)
{
    // چک cancellation در نقاط مختلف
    ct.ThrowIfCancellationRequested();   // اگر cancel شده → OperationCanceledException

    var response = await http.GetAsync(url, ct);   // ct به HTTP پاس می‌شود

    ct.ThrowIfCancellationRequested();
    // process
}
```

## ۳. IsCancellationRequested در برابر Throw

```csharp
// Throw — exception-based
try
{
    await LongOperationAsync(ct);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Cancelled");
}

// IsCancellationRequested — check-based
while (!ct.IsCancellationRequested)
{
    // work
}
```

## ۴. Register — callback هنگام cancel

```csharp
using var registration = ct.Register(() =>
{
    Console.WriteLine("Cancellation requested!");
});
```

## ۵. CancellationToken در Task

```csharp
var cts = new CancellationTokenSource();
var task = Task.Run(() =>
{
    for (int i = 0; i < 100; i++)
    {
        cts.Token.ThrowIfCancellationRequested();
        Thread.Sleep(50);
    }
}, cts.Token);

// cancel بعد از ۲ ثانیه
await Task.Delay(2000);
cts.Cancel();

try { await task; }
catch (OperationCanceledException) { Console.WriteLine("Task cancelled"); }
```

## ۶. CancellationTokenSource در ASP.NET

```csharp
// در controller — HttpContext.RequestAborted
public async Task<IActionResult> Get([FromServices] IMyService svc, CancellationToken ct)
{
    var data = await svc.GetDataAsync(ct);   // ct از request
    return Ok(data);
}
```

## ۷. Linked CancellationToken

```csharp
var cts1 = new CancellationTokenSource();
var cts2 = new CancellationTokenSource();
var linked = CancellationTokenSource.CreateLinkedTokenSource(cts1.Token, cts2.Token);
// linked.Token cancel می‌شود اگر هر کدام cancel شود
```

## ۸. Best Practice

- همیشه `CancellationToken` را به async methodها پاس دهید
- در حلقه‌ها `ThrowIfCancellationRequested` چک کنید
- `CancelAfter` برای timeout
- `using` برای CancellationTokenSource
- در UI — cancel button به `cts.Cancel()` وصل کنید

## خطاهای رایج
- فراموش کردن پاس دادن ct به inner calls
- `Thread.Sleep` به‌جای `await Task.Delay` → ct کار نمی‌کند
- `catch (Exception)` که `OperationCanceledException` را هم می‌گیرد → `catch (OperationCanceledException)` جدا
- `cts.Cancel()` بدون `await task` → task ممکن است ادامه دهد

## جمع‌بندی
- CancellationToken برای cooperative cancellation
- `ThrowIfCancellationRequested` در نقاط
- `CancelAfter` برای timeout
- جلسهٔ بعد: فاز ۴ — C# مدرن
