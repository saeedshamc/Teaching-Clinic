# پاسخ تمرین‌های جلسه ۱۳۶

1. Stack = value types, fast, limited؛ Heap = reference types, GC managed
2. Deterministic cleanup — `using` statement calls Dispose()
3. Reuse buffers — reduces allocations and GC pressure
4. `Span<int> span = stackalloc int[10]` — stack-only memory
5. `GC.GetGCMemoryInfo()` → HeapSizeBytes, FragmentedBytes, PauseTime
6. `ObjectPool<T>` or custom pool with `ConcurrentBag<T>`
