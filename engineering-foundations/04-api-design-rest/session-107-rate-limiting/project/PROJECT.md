# پروژه: Rate Limit Gateway

## spec
یک rate limit gateway بسازید:
- `RateLimiter` interface — is_allowed, headers
- `FixedWindow`, `SlidingWindow`, `TokenBucket` implementations
- `TieredRateLimiter` — per-user limits
- `EndpointRateLimiter` — per-endpoint rules
- `RedisRateLimiter` — distributed
- test برای all algorithms.
