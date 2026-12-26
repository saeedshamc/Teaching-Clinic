# تمرین‌ها — جلسهٔ ۱۲۴

## آسان
1. `CacheAside` را برای `delete` pattern هم تست کنید — delete from DB + invalidate.
2. `WriteBehind` را برای `flush_interval` (time-based) هم پشتیبانی کنید.

## متوسط
3. `request_coalescing` اضافه کنید — single-flight برای concurrent misses.
4. `CacheAside` را برای negative caching هم پشتیبانی کنید — cache `None` results.

## سخت
5. `RefreshAhead` pattern پیاده کنید — refresh قبل از expiry.
6. `CacheWarmer` برای pre-populating hot keys بسازید.
