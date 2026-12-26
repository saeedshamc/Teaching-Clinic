# پروژه: Cache Framework

## spec
یک cache framework بسازید:
- `CachePattern` interface — get, set, delete
- `CacheAside`, `WriteThrough`, `WriteBehind` implementations
- `RequestCoalescer` — single-flight
- `NegativeCache` — cache misses
- `CacheWarmer` — pre-populate
- `CacheMetrics` — hit/miss/stampede tracking
- test برای all patterns.
