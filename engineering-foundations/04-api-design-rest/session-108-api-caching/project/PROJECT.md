# پروژه: Cache Manager

## spec
یک cache manager بسازید:
- `CacheStrategy` — ttl, etag, invalidation rules
- `MultiLevelCache` — L1 (memory) + L2 (Redis)
- `CacheWarming` — pre-populate hot keys
- `CacheMetrics` — hit rate, miss rate, evictions
- `ConditionalGET` — full ETag/Last-Modified support
- test برای cache behaviors.
