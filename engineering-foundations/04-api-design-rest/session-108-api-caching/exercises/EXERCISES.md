# تمرین‌ها — جلسهٔ ۱۰۸

## آسان
1. `CacheControl` را برای `stale-if-error` هم extend کنید.
2. `generate_etag` را برای stable JSON (sorted keys) تست کنید — order shouldn't matter.

## متوسط
3. `ServerCache` را با LRU eviction پیاده کنید — max_size limit.
4. `ConditionalRequestHandler` را برای `If-Modified-Since` هم پشتیبانی کنید.

## سخت
5. Redis-backed cache پیاده کنید — `GET`/`SET`/`EXPIRE`.
6. Cache stampede prevention اضافه کنید — request coalescing (single-flight).
