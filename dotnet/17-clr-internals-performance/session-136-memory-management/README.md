# جلسه ۱۳۶ — مدیریت حافظه در .NET

## اهداف یادگیری
- Stack vs Heap
- IDisposable pattern
- Object pooling با ArrayPool
- Span<T> و stackalloc
- MemoryMarshal و unsafe operations
- GC.GetGCMemoryInfo
- LOH و pinned memory

## پیش‌نیازها
- جلسهٔ ۱۳۵

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Stack vs Heap

```
Stack:           Heap:
- Value types    - Reference types
- LIFO          - GC managed
- Fast          - Flexible
- Limited size   - Large
- No GC         - GC collects
```

```csharp
int stackVar = 42;           // stack
var heapObj = new object();  // heap (pointer on stack)
```

## ۲. IDisposable Pattern

```csharp
public class Resource : IDisposable
{
    private bool _disposed;

    public void Dispose()
    {
        if (!_disposed)
        {
            // cleanup
            _disposed = true;
        }
        GC.SuppressFinalize(this);
    }

    ~Resource() => Dispose(); // finalizer
}

// Usage
using (var resource = new Resource())
{
    // use resource
} // automatically disposed
```

## ۳. ArrayPool — Object Pooling

```csharp
var pool = ArrayPool<byte>.Shared;
var buffer = pool.Rent(1024);  // rent from pool
try
{
    // use buffer
}
finally
{
    pool.Return(buffer);  // return to pool
}
```

**Benefit:** Avoids repeated allocations — reduces GC pressure.

## ۴. Span<T> — Stack-Only Memory

```csharp
Span<int> span = stackalloc int[10];
for (int i = 0; i < span.Length; i++)
    span[i] = i * i;

// No heap allocation!
// Cannot be used in async methods
```

## ۵. MemoryMarshal — Zero-Copy Operations

```csharp
var bytes = new byte[] { 1, 2, 3, 4 };
var ints = MemoryMarshal.Cast<byte, int>(bytes.AsSpan());
// Reinterpret bytes as ints — no copying
```

## ۶. GC Memory Info

```csharp
var info = GC.GetGCMemoryInfo();
Console.WriteLine($"Heap: {info.HeapSizeBytes / 1024 / 1024} MB");
Console.WriteLine($"Fragmented: {info.FragmentedBytes} bytes");
Console.WriteLine($"Pause: {info.PauseTimePercentage}%");
```

## ۷. LOH — Large Object Heap

Objects > 85KB go to LOH:

```csharp
var largeArray = new byte[100 * 1024]; // LOH
var smallArray = new byte[1024];        // Gen 0
```

LOH is collected less frequently — gen 2 collections.

## ۸. Pinned Memory

```csharp
var handle = GCHandle.Alloc(obj, GCHandleType.Pinned);
try
{
    var ptr = handle.AddrOfPinnedObject();
    // use pointer
}
finally
{
    handle.Free(); // MUST free!
}
```

**Warning:** Pinning prevents GC compaction — use sparingly.

## ۹. Best Practices

- Use `using` for IDisposable
- Pool objects with ArrayPool for hot paths
- Use Span for stack-only operations
- Avoid pinning unless necessary
- Monitor GC with dotnet-counters
- Minimize allocations in loops

## 10. پروژهٔ این جلسه

- Stack vs Heap demo
- IDisposable pattern
- ArrayPool usage
- Span and MemoryMarshal
- GC info
- Pinned memory

## جمع‌بندی
- Stack = value types, Heap = reference types
- IDisposable = deterministic cleanup
- ArrayPool = reuse buffers
- Span = stack-only memory
- LOH = large objects
- Pinned = fixed memory address
- جلسهٔ بعد: Profiling و Diagnostics
