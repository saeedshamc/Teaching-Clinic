# جلسهٔ ۱۲۳ — Redis TTL & Expiration

## اهداف یادگیری
- TTL commands (EXPIRE, TTL, PERSIST)
- Expiration policies (8 modes)
- TTL patterns: sessions, rate limiting, idempotency
- Sliding vs fixed expiration
- Memory management

## پیش‌نیازها
- session-122 (data types)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — TTL Commands

```python
r.setex("key", 60, "value")        # set with 60s TTL
r.expire("key", 30)                # set TTL to 30s
r.ttl("key")                       # get TTL (-1=no expiry, -2=not exists)
r.pttl("key")                      # TTL in milliseconds
r.persist("key")                   # remove TTL (persist forever)
```

## مبحث ۲ — Expiration Policies

وقتی memory full می‌شود، Redis چه keyهایی را حذف کند؟

| Policy | Behavior |
|---|---|
| `noeviction` | error — هیچ key حذف نمی‌شود (default) |
| `allkeys-lru` | least recently used |
| `allkeys-lfu` | least frequently used |
| `allkeys-random` | random |
| `volatile-*` | فقط keys با TTL |

## مبحث ۳ — TTL Patterns

### Session Store (sliding expiration)
```python
# Create: SET session:abc data EX 1800
# Access: GET + EXPIRE 1800 (refresh TTL)
```

### Fixed Window Rate Limiter
```python
key = f"ratelimit:{user}:{window_id}"
count = INCR key
if count == 1: EXPIRE key window_seconds
```

### Idempotency Keys
```python
SET idem:{key} result NX EX 86400
# NX = only if not exists → duplicate detection
```

## مبحث ۴ — کد

`src/ttl.py`:

- `ttl_demo()` — basic TTL commands
- `expiration_policies()` — 8 eviction policies
- `SessionStore` — sliding expiration sessions
- `RateLimitWindow` — fixed window با TTL
- `IdempotencyStore` — NX + EX pattern

`src/test_ttl.py` — ۵ تست.

## مبحث ۵ — Best Practices

| Pattern | TTL | Reason |
|---|---|---|
| Sessions | 30min sliding | security + UX |
| Cache | varies by data | freshness vs hit rate |
| Rate limit counters | window duration | auto-cleanup |
| Idempotency keys | 24h | retry window |
| Temporary data | explicit | prevent memory leak |

## کد
- TTL patterns + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Memory leak | keys بدون TTL | EXPIRE همهٔ temporary keys |
| Session hijack | no expiry | short TTL + sliding |
| Rate limit bypass | no window reset | TTL auto-cleanup |
| Stale cache | TTL too long | balance freshness/performance |

## بهترین Practices
- [ ] TTL برای هر temporary key
- [ ] sliding expiration برای sessions
- [ ] `volatile-lru` برای cache-heavy workloads
- [ ] monitor `evicted_keys` metric
- [ ] `noeviction` برای critical data
- [ ] document TTL per key type

## جمع‌بندی

TTL و expiration policies را پیاده کردید.

**جلسهٔ بعدی:** session-124 — Caching Patterns (Cache-Aside, Write-Through)

## لینک‌های مرتبط
- session-122 — data types
- session-124 — caching patterns
- session-125 — cache invalidation
- session-108 — HTTP caching (API level)
