# پاسخ تمرین‌های جلسه ۴۲

## آسان
1. `lock(obj){counter++;}`
2. `Interlocked.Increment(ref counter)`
3. `thread.Start(); thread.Join();`

## متوسط
4. `using var m=new Mutex(false,"Global\MyMutex"); m.WaitOne(); ... m.ReleaseMutex();`
5. `rwLock.EnterReadLock(); try{...}finally{rwLock.ExitReadLock();}`

## سخت
```csharp
var sem=new SemaphoreSlim(10); // max 10 concurrent
await sem.WaitAsync();
try{ await db.Query(); }finally{ sem.Release(); }
```
