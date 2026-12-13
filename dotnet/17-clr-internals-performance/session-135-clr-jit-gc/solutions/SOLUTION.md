# پاسخ تمرین‌های جلسه ۱۳۵

1. Common Language Runtime — .NET runtime environment
2. Just-In-Time — IL compiled to machine code at runtime
3. Gen 0 (new), Gen 1 (survived), Gen 2 (long-lived), LOH (large)
4. `GC.CollectionCount(0/1/2)` + `GC.GetTotalMemory(false)`
5. `int a=5,b=a` (independent) vs `list2=list1` (shared)
6. `dotnet-counters monitor` → GC heap size, gen collections
