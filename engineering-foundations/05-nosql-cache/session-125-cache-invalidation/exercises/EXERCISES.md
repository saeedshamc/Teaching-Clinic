# تمرین‌ها — جلسهٔ ۱۲۵

## آسان
1. `TagInvalidation` را برای nested tags تست کنید — `patients:active`.
2. `EventInvalidation` را برای wildcard subscriptions تست کنید — `patient.*`.

## متوسط
3. `VersionInvalidation` را برای atomic version bump تست کنید — `INCR ver:{key}`.
4. `WriteInvalidate` را برای batch invalidation هم پشتیبانی کنید — `invalidate_many(keys)`.

## سخت
5. `CacheAside` را با `stale-while-revalidate` ترکیب کنید — serve stale + refresh async.
6. `InvalidationQueue` برای reliable event delivery پیاده کنید — retry + DLQ.
