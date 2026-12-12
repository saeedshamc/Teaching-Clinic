# جلسه ۴۴ — Channels

## اهداف یادگیری
- `Channel<T>` برای producer/consumer
- `Channel.CreateBounded` و `CreateUnbounded`
- `WriteAsync`/`ReadAsync` و cancellation
- وقتی Channel بهتر از Queue+lock است

## پیش‌نیازها
- جلسهٔ ۴۳

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Channel چیست؟

`System.Threading.Channels` — async queue برای producer/consumer بدون lock دستی.

```csharp
using System.Threading.Channels;

// Unbounded — بدون محدودیت
var channel = Channel.CreateUnbounded<int>();

// Bounded — ظرفیت محدود
var bounded = Channel.CreateBounded<int>(new BoundedChannelOptions(10)
{
    FullMode = BoundedChannelFullMode.Wait,   // صبر وقتی پر است
    SingleReader = true,
    SingleWriter = false
});
```

## ۲. Producer/Consumer

```csharp
var channel = Channel.CreateUnbounded<int>();

// Producer
_ = Task.Run(async () =>
{
    for (int i = 0; i < 10; i++)
    {
        await channel.Writer.WriteAsync(i);
        Console.WriteLine($"Produced {i}");
    }
    channel.Writer.Complete();   // سیگنال پایان
});

// Consumer
await foreach (var item in channel.Reader.ReadAllAsync())
{
    Console.WriteLine($"Consumed {item}");
}
```

## ۳. TryWrite و TryRead

```csharp
// non-blocking
if (channel.Writer.TryWrite(42)) { ... }
if (channel.Reader.TryRead(out var item)) { ... }

// با timeout
if (await channel.Reader.WaitToReadAsync(TimeSpan.FromSeconds(5)))
{
    var item = channel.Reader.ReadAsync().Result;
}
```

## ۴. Completion

```csharp
// Producer پایان می‌دهد
channel.Writer.Complete();

// Consumer متوجه می‌شود
await foreach (var item in channel.Reader.ReadAllAsync())
{
    // تا وقتی Complete نشده اجرا می‌شود
}
// بعد از Complete → loop تمام می‌شود
```

## ۵. BoundedChannelOptions

```csharp
var options = new BoundedChannelOptions(100)
{
    FullMode = BoundedChannelFullMode.DropOldest,   // قدیمی‌ترین را حذف کن
    // یا DropNewest, DropWrite (write fail), Wait (صبر)
    SingleReader = true,
    SingleWriter = false,
    AllowSynchronousContinuations = false
};
```

## ۶. Channel در برابر Queue+lock

| Queue + lock | Channel |
|---|---|
| lock دستی | async-native |
| blocking | async await |
| simple | producer/consumer pattern |
| .NET قدیمی | .NET Core 3.0+ |

## ۷. مثال — Pipeline

```csharp
var channel = Channel.CreateBounded<int>(10);

// Stage 1: Producer
_ = Task.Run(async () =>
{
    for (int i = 0; i < 100; i++)
        await channel.Writer.WriteAsync(i);
    channel.Writer.Complete();
});

// Stage 2: Transformer
var transformed = Channel.CreateUnbounded<int>();
_ = Task.Run(async () =>
{
    await foreach (var item in channel.Reader.ReadAllAsync())
        await transformed.Writer.WriteAsync(item * 2);
    transformed.Writer.Complete();
});

// Stage 3: Consumer
await foreach (var item in transformed.Reader.ReadAllAsync())
    Console.WriteLine(item);
```

## خطاهای رایج
- فراموش کردن `Complete()` → consumer برای همیشه صبر می‌کند
- `ReadAsync` بدون Check `Completion` → hang
- bounded بدون FullMode مناسب → deadlock
- `TryWrite` روی bounded پر → false → handle کنید

## جمع‌بندی
- Channel برای async producer/consumer
- Bounded برای backpressure، Unbounded برای ساده
- `Complete()` برای سیگنال پایان
- جلسهٔ بعد: CancellationToken
