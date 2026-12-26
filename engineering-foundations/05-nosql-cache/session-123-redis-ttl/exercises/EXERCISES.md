# تمرین‌ها — جلسهٔ ۱۲۳

## آسان
1. `SessionStore` را برای absolute expiration هم پشتیبانی کنید — `max_session_age`.
2. `RateLimitWindow` را برای sliding window algorithm هم پیاده کنید.

## متوسط
3. `IdempotencyStore` را برای storing actual response body هم extend کنید — `GET idem:{key}`.
4. `ttl_demo` را برای `EXPIREAT` (absolute timestamp) هم تست کنید.

## سخت
5. `CacheWarmer` پیاده کنید — pre-populate hot keys با TTL.
6. `TTLMonitor` بسازید — track keys nearing expiration.
