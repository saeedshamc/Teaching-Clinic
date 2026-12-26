# تمرین‌ها — جلسهٔ ۱۳۲

## آسان
1. `MemorySimulator` را برای `expire_key` (manual TTL set) هم اضافه کنید.
2. `estimate_memory_usage` را برای hash و list structures هم دقیق کنید.

## متوسط
3. `MemoryProfiler` بسازید — top-N largest keys در simulator.
4. `PolicyBenchmark` برای compare eviction policies روی workload بنویسید.

## سخت
5. `AdaptivePolicy` پیاده کنید — switch policy based on hit rate.
6. `MemoryLeakDetector` برای track keys that never get accessed بنویسید.
