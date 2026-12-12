# پاسخ تمرین‌های جلسه ۴۴

## آسان
1. `var ch=Channel.CreateUnbounded<int>(); await ch.Writer.WriteAsync(42); var item=await ch.Reader.ReadAsync();`
2. `ch.Writer.Complete()` بعد از producer
3. `if(ch.Writer.TryWrite(42)){...} if(ch.Reader.TryRead(out var i)){...}`

## متوسط
4. `Channel.CreateBounded<int>(new BoundedChannelOptions(10){FullMode=BoundedChannelFullMode.Wait})`
5. دو channel با دو Task.Run — یکی read از ch1 write به ch2

## سخت
```csharp
var workChannel=Channel.CreateUnbounded<WorkItem>();
// Producers write to channel
// N workers: await foreach(var item in channel.Reader.ReadAllAsync()) Process(item);
// Channel thread-safe برای چند consumer
```
