# تمرین‌ها — جلسهٔ ۱۲۷

## آسان
1. `FixedWindowLimiter` را برای per-endpoint limits extend کنید — `rl:{user}:{endpoint}:{window}`.
2. `TokenBucketLimiter` را برای burst capacity هم پشتیبانی کنید — `burst` param.

## متوسط
3. `SlidingWindowLimiter` را برای approximate sliding window هم پیاده کنید — weighted previous window.
4. `RateLimitHeaders` generator اضافه کنید — `X-RateLimit-*` headers.

## سخت
5. `DistributedRateLimiter` با Redis Cluster topology تست کنید — hash slot awareness.
6. `RateLimitBypass` detection اضافه کنید — IP rotation detection.
