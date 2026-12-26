# تمرین‌ها — جلسهٔ ۱۰۷

## آسان
1. `TokenBucketRateLimiter` را برای per-endpoint limits extend کنید — `is_allowed(key, endpoint)`.
2. `rate_limit_headers` را برای `RateLimit-*` (IETF draft) format هم تولید کنید.

## متوسط
3. `SlidingWindowRateLimiter` را با approximate counting پیاده کنید — fixed window + weighted.
4. `TieredRateLimiter` را با custom tiers از config بخوانید — JSON/YAML.

## سخت
5. Redis-backed rate limiter پیاده کنید — `INCR` + `EXPIRE`.
6. Rate limit bypass detection اضافه کنید — sudden spike → alert.
