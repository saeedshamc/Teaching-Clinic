# پاسخ تمرین‌های جلسه ۴۵

## آسان
1. `var cts=new CancellationTokenSource(); cts.CancelAfter(5000);`
2. `ct.ThrowIfCancellationRequested()` در هر iteration
3. `await Task.Delay(100, ct)`

## متوسط
4. `var linked=CancellationTokenSource.CreateLinkedTokenSource(ct1,ct2);`
5. `using var reg=ct.Register(()=>Console.WriteLine("cancelled"));`

## سخت
```csharp
var cts=new CancellationTokenSource();
var downloadTask=DownloadAsync(url,cts.Token);
// button click: cts.Cancel();
// await downloadTask → OperationCanceledException
```
