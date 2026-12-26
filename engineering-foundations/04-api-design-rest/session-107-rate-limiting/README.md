# جلسهٔ ۱۰۷ — Rate Limiting & Throttling

## اهداف یادگیری
- Rate limiting algorithms
- Fixed window vs sliding window vs token bucket
- Rate limit headers
- Tiered rate limiting
- Throttling vs rate limiting
- Distributed rate limiting

## پیش‌نیازها
- session-106 (auth — user identification)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Rate Limiting؟

```
- Prevent abuse (scraping, brute force)
- Protect backend resources
- Fair usage per user
- Cost control (API calls = money)
```

## مبحث ۲ — Algorithms

### Fixed Window
```
Window: 60s, Limit: 100
[0-60s): count requests → if > 100, block
[60-120s): reset counter
```
- ✅ Simple، fast
- ❌ Burst at window boundary (199 requests in 2s)

### Sliding Window (Log)
```
Keep log of request timestamps
Count requests in last 60s
```
- ✅ Accurate
- ❌ Memory heavy for high throughput

### Token Bucket
```
Bucket: capacity=100 tokens, refill=10/sec
Each request: -1 token
Refill: +10 tokens/sec up to capacity
```
- ✅ Allows bursts
- ✅ Smooth rate
- ❌ Slightly complex

## مبحث ۳ — کد

`src/ratelimit.py`:

- `FixedWindowRateLimiter` — counter per window
- `SlidingWindowRateLimiter` — request log deque
- `TokenBucketRateLimiter` — token bucket with refill
- `rate_limit_headers()` — X-RateLimit-* headers
- `TieredRateLimiter` — different limits per tier

`src/test_ratelimit.py` — ۵ تست.

## مبحث ۴ — Headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1699999999
Retry-After: 60
```

## مبحث ۵ — Distributed Rate Limiting

In-memory limiters work for single instance. For distributed:

| Tool | Approach |
|---|---|
| Redis | INCR + EXPIRE per key |
| Nginx | `limit_req_zone` |
| API Gateway | built-in rate limiting |
| Envoy | rate limit service |

## کد
- 3 algorithms + headers + tiers + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Burst bypass | fixed window boundary | sliding window یا token bucket |
| Memory leak | no cleanup | TTL یا periodic cleanup |
| Inconsistent limits | per-instance counters | Redis shared store |
| No feedback | client doesn't know limit | rate limit headers |

## بهترین Practices
- [ ] token bucket برای most APIs
- [ ] rate limit headers در response
- [ ] 429 status + Retry-After
- [ ] tiered limits (free/pro/enterprise)
- [ ] Redis برای distributed
- [ ] different limits per endpoint (login stricter)
- [ ] monitor rate limit hits

## جمع‌بندی

Rate limiting algorithms را پیاده کردید.

**جلسهٔ بعدی:** session-108 — API Caching & ETags

## لینک‌های مرتبط
- session-92 — HTTP caching مقدمه‌ای
- session-96 — pagination
- session-107 — caching در production
- session-114 — API ecosystem
