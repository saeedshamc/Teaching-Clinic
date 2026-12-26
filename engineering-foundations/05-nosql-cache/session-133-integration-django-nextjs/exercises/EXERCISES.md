# تمرین‌ها — جلسهٔ ۱۳۳

## آسان
1. `cache_utils.py` را برای `cache_delete_pattern` (bulk invalidation) هم اضافه کنید.
2. Next.js `cache.ts` را برای `cacheDelete` و `cacheExists` هم پیاده کنید.

## متوسط
3. `CacheWarming` برای pre-populate keys بعد از deploy بنویسید.
4. `CacheHealth` برای monitor hit rate و latency اضافه کنید.

## سخت
5. `MultiLayerCache` پیاده کنید — browser → CDN → Redis → DB با fallback.
6. `CacheConsistency` برای verify cache vs DB divergence بنویسید.
