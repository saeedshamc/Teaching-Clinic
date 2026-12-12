# جلسه ۴۲ — Thread و Locking

## اهداف یادگیری
- `Thread` برای کارهای low-level
- `lock`, `Monitor`, `Mutex` برای synchronization
- `Interlocked` برای atomic operations
- Thread safety را درک کنید

## پیش‌نیازها
- جلسهٔ ۴۱

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Thread — raw threading

```csharp
var thread = new Thread(() =>
{
    for (int i = 0; i < 5; i++)
        Console.WriteLine($"Thread {Thread.CurrentThread.ManagedThreadId}: {i}");
});
thread.Start();
thread.Join();   // صبر برای تمام شدن
```

**توجه:** در .NET مدرن، `Task.Run` و `async/await` را ترجیح دهید — Thread raw برای موارد خاص.

## ۲. Shared state problem

```csharp
int counter = 0;
var threads = Enumerable.Range(0, 10).Select(_ => new Thread(() =>
{
    for (int i = 0; i < 1000; i++) counter++;   // race condition!
})).ToArray();
// نتیجه: counter ممکن است < 10000 باشد
```

## ۳. lock — ساده‌ترین synchronization

```csharp
int counter = 0;
var lockObj = new object();

void Increment()
{
    lock (lockObj)
    {
        counter++;   // فقط یک thread در هر زمان
    }
}
```

**قواعد:**
- همیشه روی `private readonly object` lock کنید
- هرگز روی `this`، `string` یا public object lock نکنید
- lock را نگه ندارید طولانی — performance می‌میرد

## ۴. Interlocked — atomic بدون lock

```csharp
int counter = 0;
Interlocked.Increment(ref counter);   // atomic
Interlocked.Add(ref counter, 5);
Interlocked.Exchange(ref counter, 0);
Interlocked.CompareExchange(ref counter, 10, 0);   // اگر 0 بود 10 کن
```

برای عملیات ساده atomic — سریع‌تر از lock.

## ۵. Mutex — cross-process

```csharp
using var mutex = new Mutex(false, "MyAppMutex");
mutex.WaitOne();   // صبر برای دسترسی
// critical section
mutex.ReleaseMutex();
```

برای synchronization بین processها (نه فقط thread).

## ۶. ReaderWriterLockSlim

```csharp
var rwLock = new ReaderWriterLockSlim();

// چند reader هم‌زمان
rwLock.EnterReadLock();
try { var data = sharedData; }
finally { rwLock.ExitReadLock(); }

// فقط یک writer
rwLock.EnterWriteLock();
try { sharedData = newValue; }
finally { rwLock.ExitWriteLock(); }
```

## ۷. Volatile

```csharp
volatile bool _flag = false;
// تضمین می‌کند تغییرات _flag برای همه threadها visible باشد
// برای flagهای ساده — نه برای compound operations
```

## ۸. ThreadPool

```csharp
// ThreadPool به‌صورت خودکار threadها را مدیریت می‌کند
ThreadPool.QueueUserWorkItem(_ => { /* work */ });
// یا Task.Run — که همان را استفاده می‌کند
```

## خطاهای رایج
- race condition روی shared state → lock یا Interlocked
- lock روی this/string → deadlock یا external interference
- holding lock طولانی → performance
- `volatile` برای compound operation → کافی نیست → lock لازم
- Thread.Abort → در .NET Core وجود ندارد

## جمع‌بندی
- `Task.Run` برای کارهای معمول، `Thread` برای موارد خاص
- `lock` برای critical section
- `Interlocked` برای atomic ساده
- `ReaderWriterLockSlim` برای read-heavy
- جلسهٔ بعد: Parallel و PLINQ
