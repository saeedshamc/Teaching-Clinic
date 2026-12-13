# پاسخ تمرین‌های جلسه ۱۳۷

1. Real-time .NET runtime metrics — CPU, GC, memory
2. Distributed tracing — captures operation duration and context
3. Metrics API — counters, histograms, gauges for monitoring
4. `Stopwatch.StartNew()` → code → `sw.Stop()` → `sw.Elapsed`
5. `meter.CreateCounter<long>("name")` + `.Add(1, tags)`
6. `[EventSource]` class + `[Event]` methods + `EventListener`
