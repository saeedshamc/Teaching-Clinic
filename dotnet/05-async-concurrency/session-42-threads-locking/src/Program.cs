// جلسه ۴۲ — Thread و Locking

// ۱. Race condition — بدون lock
Console.WriteLine("=== Race condition (no lock) ===");
int counter = 0;
var threads = Enumerable.Range(0, 5).Select(_ => new Thread(() =>
{
    for (int i = 0; i < 10000; i++) counter++;
})).ToArray();
foreach (var t in threads) t.Start();
foreach (var t in threads) t.Join();
Console.WriteLine($"Counter without lock: {counter} (expected 50000)");

// ۲. با lock
Console.WriteLine("\n=== With lock ===");
int safeCounter = 0;
var lockObj = new object();
var safeThreads = Enumerable.Range(0, 5).Select(_ => new Thread(() =>
{
    for (int i = 0; i < 10000; i++)
    {
        lock (lockObj) safeCounter++;
    }
})).ToArray();
foreach (var t in safeThreads) t.Start();
foreach (var t in safeThreads) t.Join();
Console.WriteLine($"Counter with lock: {safeCounter}");

// ۳. Interlocked — بدون lock
Console.WriteLine("\n=== Interlocked ===");
int atomicCounter = 0;
var atomicThreads = Enumerable.Range(0, 5).Select(_ => new Thread(() =>
{
    for (int i = 0; i < 10000; i++) Interlocked.Increment(ref atomicCounter);
})).ToArray();
foreach (var t in atomicThreads) t.Start();
foreach (var t in atomicThreads) t.Join();
Console.WriteLine($"Counter with Interlocked: {atomicCounter}");

// ۴. Mutex — cross-process (demo)
Console.WriteLine("\n=== Mutex ===");
using var mutex = new Mutex(false, "DemoMutex");
mutex.WaitOne();
Console.WriteLine("Inside mutex — critical section");
mutex.ReleaseMutex();

// ۵. volatile flag — باید field باشد نه local
Console.WriteLine("\n=== Volatile flag ===");
VolatileFlag.Reset();
var worker = new Thread(() =>
{
    while (!VolatileFlag.Value) Thread.Sleep(10);
    Console.WriteLine("Worker saw flag=true");
});
worker.Start();
Thread.Sleep(50);
VolatileFlag.Set();
worker.Join();

// ۶. ReaderWriterLockSlim
Console.WriteLine("\n=== ReaderWriterLockSlim ===");
var rwLock = new ReaderWriterLockSlim();
int sharedData = 0;
var readers = Enumerable.Range(0, 3).Select(_ => new Thread(() =>
{
    rwLock.EnterReadLock();
    for (int i = 0; i < 100; i++) { var x = sharedData; Thread.Sleep(1); }
    rwLock.ExitReadLock();
})).ToArray();
var writer = new Thread(() =>
{
    rwLock.EnterWriteLock();
    sharedData = 42;
    rwLock.ExitWriteLock();
});
foreach (var t in readers) t.Start();
writer.Start();
foreach (var t in readers) t.Join();
writer.Join();
Console.WriteLine($"Shared data: {sharedData}");

public static class VolatileFlag
{
    private static volatile bool _value;
    public static bool Value => _value;
    public static void Set() => _value = true;
    public static void Reset() => _value = false;
}
