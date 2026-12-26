# راه‌حل‌ها — جلسهٔ ۱۰۷

۱. nested dict: endpoint → limiter.
۲. `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`.
۳. previous window count * overlap ratio.
۴. yaml.safe_load → TIERS.
۵. redis.incr(key) + expire.
۶. sliding average → threshold alert.
