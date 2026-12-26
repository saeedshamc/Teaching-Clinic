# پروژه: Cache Invalidation Manager

## spec
یک invalidation manager بسازید:
- `InvalidationStrategy` interface
- `TTLInvalidator`, `WriteInvalidator`, `TagInvalidator`, `EventInvalidator`
- `InvalidationQueue` — reliable async invalidation
- `StaleDataDetector` — find potentially stale keys
- `InvalidationMetrics` — track invalidation events
- test برای all strategies.
