using System.Buffers;
using System.Runtime.InteropServices;

Console.WriteLine("=== Memory Management Deep Dive ===\n");

// 1. Stack vs Heap
Console.WriteLine("1. Stack vs Heap:");
int stackVar = 42;
var heapObj = new object();
Console.WriteLine($"  Stack variable: {stackVar}");
Console.WriteLine($"  Heap object: {heapObj.GetHashCode()}");

// 2. IDisposable pattern
Console.WriteLine("\n2. IDisposable Pattern:");
using (var resource = new UnmanagedResource())
{
    resource.DoWork();
}
Console.WriteLine("  Resource disposed");

// 3. ArrayPool — object pooling
Console.WriteLine("\n3. ArrayPool<T>:");
var pool = ArrayPool<byte>.Shared;
var rented = pool.Rent(1024);
try
{
    rented[0] = 42;
    Console.WriteLine($"  Rented array length: {rented.Length}");
}
finally
{
    pool.Return(rented);
    Console.WriteLine("  Array returned to pool");
}

// 4. Span<T> — stack-only memory
Console.WriteLine("\n4. Span<T>:");
Span<int> span = stackalloc int[10];
for (int i = 0; i < span.Length; i++) span[i] = i * i;
Console.WriteLine($"  Span sum: {span.ToArray().Sum()}");

// 5. MemoryMarshal — unsafe operations
Console.WriteLine("\n5. MemoryMarshal:");
var bytes = new byte[] { 1, 2, 3, 4 };
var ints = MemoryMarshal.Cast<byte, int>(bytes.AsSpan());
Console.WriteLine($"  Cast bytes to ints: {ints.Length} elements");

// 6. GC.GetGCMemoryInfo
Console.WriteLine("\n6. GC Memory Info:");
var info = GC.GetGCMemoryInfo();
Console.WriteLine($"  Heap size: {info.HeapSizeBytes / 1024 / 1024} MB");
Console.WriteLine($"  Fragmented: {info.FragmentedBytes / 1024} KB");
Console.WriteLine($"  Pause time: {info.PauseTimePercentage:F2}%");

// 7. Large Object Heap
Console.WriteLine("\n7. LOH (Large Object Heap):");
var largeArray = new byte[100 * 1024]; // >85KB → LOH
Console.WriteLine($"  Large array allocated: {largeArray.Length} bytes");

// 8. pinned memory
Console.WriteLine("\n8. Pinned Memory:");
var handle = GCHandle.Alloc(new byte[100], GCHandleType.Pinned);
try
{
    var ptr = handle.AddrOfPinnedObject();
    Console.WriteLine($"  Pinned object at: 0x{ptr.ToInt64():X}");
}
finally
{
    handle.Free();
    Console.WriteLine("  Handle freed");
}

// Helper class
public class UnmanagedResource : IDisposable
{
    private bool _disposed;
    public void DoWork() => Console.WriteLine("  Working...");
    public void Dispose()
    {
        if (!_disposed)
        {
            Console.WriteLine("  Cleaning up...");
            _disposed = true;
        }
    }
}
