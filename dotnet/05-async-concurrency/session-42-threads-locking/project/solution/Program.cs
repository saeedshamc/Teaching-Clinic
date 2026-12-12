// پاسخ پروژهٔ جلسه ۴۲ — Producer/Consumer با Buffer امن

public class ThreadSafeBuffer<T>
{
    private readonly Queue<T> _queue = new();
    private readonly object _lock = new();
    private bool _completed;
    public int Count { get { lock (_lock) return _queue.Count; } }
    public bool IsEmpty => Count == 0;

    public void Enqueue(T item)
    {
        lock (_lock) { _queue.Enqueue(item); Monitor.Pulse(_lock); }
    }

    public T? Dequeue()
    {
        lock (_lock)
        {
            while (_queue.Count == 0 && !_completed)
                Monitor.Wait(_lock);
            if (_queue.Count == 0) return default;
            return _queue.Dequeue();
        }
    }

    public void Complete()
    {
        lock (_lock) { _completed = true; Monitor.PulseAll(_lock); }
    }
}

var buffer = new ThreadSafeBuffer<int>();
int produced = 0, consumed = 0;

var producers = Enumerable.Range(0, 2).Select(id => new Thread(() =>
{
    for (int i = 0; i < 50; i++)
    {
        buffer.Enqueue(id * 1000 + i);
        Interlocked.Increment(ref produced);
        Thread.Sleep(1);
    }
})).ToArray();

var consumers = Enumerable.Range(0, 3).Select(_ => new Thread(() =>
{
    while (true)
    {
        var item = buffer.Dequeue();
        if (item == null) break;   // completed و خالی
        Interlocked.Increment(ref consumed);
        Thread.Sleep(2);
    }
})).ToArray();

foreach (var p in producers) p.Start();
foreach (var c in consumers) c.Start();
foreach (var p in producers) p.Join();
buffer.Complete();
foreach (var c in consumers) c.Join();

Console.WriteLine($"Produced: {produced}, Consumed: {consumed}, Remaining: {buffer.Count}");
