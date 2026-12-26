# تمرین‌ها — جلسهٔ ۱۳۴

## آسان
1. `MultiLayerCache` را برای `prefetch` (proactive populate) هم اضافه کنید.
2. `CacheConsistency` را برای `refresh` (force reload from origin) هم پیاده کنید.

## متوسط
3. `CacheWarming` برای batch pre-populate popular keys بنویسید.
4. `HitRateAnalyzer` برای per-layer hit rate breakdown اضافه کنید.

## سخت
5. `CacheStampedePrevention` با request coalescing پیاده کنید.
6. `ConsistencyVerifier` برای detect stale data between layers بنویسید.
