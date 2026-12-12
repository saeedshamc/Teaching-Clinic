# جلسه ۳۹ — Task و ThreadPool

## اهداف یادگیری
- `Task` برای کار async بسازید
- `Task.Run` و `Task.Factory.StartNew` را بشناسید
- `Task.WhenAll`/`WhenAny` برای چند task
- ThreadPool را درک کنید

## پیش‌نیازها
- جلسهٔ ۳۸

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Task چیست؟

`Task` = واحد کار async که در ThreadPool اجرا می‌شود و نتیجه/وضعیت دارد.

```csharp
// ساخت Task
Task t1 = Task.Run(() => Console.WriteLine("hello"));           // void
Task<int> t2 = Task.Run(() => { Thread.Sleep(100); return 42; }); // با خروجی

// صبر کردن
t1.Wait();                    // بلاک — sync
t2.Wait();
Console.WriteLine(t2.Result); // 42
```

## ۲. Task.Run — روش مدرن

```csharp
// برای CPU-bound یا I/O-bound — thread pool استفاده می‌کند
Task.Run(() =>
{
    // کار سنگین
    Thread.Sleep(500);
    return "done";
});
```

## ۳. Task.Factory.StartNew — قدیمی‌تر

```csharp
// پیش‌فرض: TaskScheduler.Current — ممکن است nested شود
var t = Task.Factory.StartNew(() => { ... });

// برای thread pool صریح:
Task.Factory.StartNew(() => { ... }, TaskCreationOptions.LongRunning);
```

`Task.Run` ساده‌تر و برای اکثر موارد کافی است.

## ۴. چند Task هم‌زمان

```csharp
var t1 = Task.Run(() => FetchData("url1"));
var t2 = Task.Run(() => FetchData("url2"));
var t3 = Task.Run(() => FetchData("url3"));

await Task.WhenAll(t1, t2, t3);   // صبر برای همه
var results = await Task.WhenAny(t1, t2, t3);  // اولین تمام‌شده
```

## ۵. Task Status و IsCompleted

```csharp
var t = Task.Run(() => { Thread.Sleep(100); return 42; });
Console.WriteLine(t.Status);          // WaitingToRun → Running → RanToCompletion
Console.WriteLine(t.IsCompleted);     // false تا تمام شود
Console.WriteLine(t.IsCompletedSuccessfully);
```

## ۶. Task.Delay — async sleep

```csharp
await Task.Delay(1000);   // بدون block کردن thread
Thread.Sleep(1000);       // block — thread را اشغال می‌کند
```

## ۷. CancellationToken (پیش‌نمایش)

```csharp
var cts = new CancellationTokenSource();
var task = Task.Run(() => { /* ... */ }, cts.Token);
cts.Cancel();   // درخواست لغو
```

## ۸. Exception در Task

```csharp
var t = Task.Run(() => throw new Exception("fail"));
try { await t; }
catch (Exception ex) { Console.WriteLine(ex.Message); }
// یا t.Exception → AggregateException
```

## خطاهای رایج
- `.Result` یا `.Wait()` روی Task → deadlock در UI/ASP.NET
- `Task.Run` برای کارهای async → nested async (async داخل async)
- فراموش کردن `await` → Task بدون اجرا
- `Task.Run` برای I/O → از async method مستقیم استفاده کنید

## جمع‌بندی
- `Task.Run` برای اجرای کد در thread pool
- `await` برای صبر بدون block
- `WhenAll`/`WhenAny` برای چند task
- جلسهٔ بعد: async/await عمیق
