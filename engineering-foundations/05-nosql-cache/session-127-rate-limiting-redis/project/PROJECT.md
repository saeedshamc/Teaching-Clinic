# پروژه: API Rate Limit Service

## spec
یک rate limit service بسازید:
- `RateLimiter` interface برای multiple algorithms
- `TieredLimiter` — per-plan limits
- `EndpointLimiter` — per-endpoint rules
- `RateLimitMiddleware` — HTTP middleware
- `RateLimitDashboard` — metrics
- `BypassDetector` — abuse detection
- test برای all scenarios.
