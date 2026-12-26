# جلسهٔ ۱۲۷ — Rate Limiting with Redis

## اهداف یادگیری
- Redis-backed rate limiting (distributed)
- Fixed window vs sliding window (sorted set)
- Token bucket with Redis hashes
- Lua scripts برای atomicity
- Distributed vs in-memory limiters

## پیش‌نیازها
- session-107 (algorithms)، 123 (TTL)، 126 (streams)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Redis؟

```
In-memory limiter → per-instance → inconsistent limits
Redis limiter    → shared state → consistent across instances
```

## مبحث ۲ — Algorithms with Redis

### Fixed Window
```python
key = f"rl:{user}:{window_id}"
INCR key → if 1: EXPIRE key window
```

### Sliding Window (sorted set)
```python
ZREMRANGEBYSCORE key 0 (now-window)
ZCARD key → if >= limit: deny
ZADD key now unique_member
EXPIRE key window
```

### Token Bucket (hash)
```python
HGETALL rl:bucket:{user} → {tokens, last}
refill → check → HSET updated
```

### Lua Script (atomic)
```lua
-- All operations atomic — no race conditions
redis.call('ZREMRANGEBYSCORE', ...)
redis.call('ZCARD', ...)
if count >= limit then return 0 end
redis.call('ZADD', ...)
return 1
```

## مبحث ۳ — کد

`src/redis_ratelimit.py`:
- `FixedWindowLimiter` — INCR + EXPIRE
- `SlidingWindowLimiter` — sorted set window
- `TokenBucketLimiter` — hash-based bucket
- `AtomicSlidingWindow` — lock-based (Lua for production)
- `SLIDING_WINDOW_LUA` — atomic script

`src/test_redis_ratelimit.py` — ۶ تست.

## مبحث ۴ — Production Notes

```python
# Production atomic version
r.eval(SLIDING_WINDOW_LUA, 1, redis_key, limit, window, now)
```

**fakeredis limitation:** Lua scripts پشتیبانی نمی‌شوند — lock-based fallback استفاده شد.

## کد
- 4 limiter implementations + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Race condition | non-atomic check+add | Lua script |
| Memory growth | no cleanup | EXPIRE on all keys |
| Clock skew | multiple servers | Redis server time |
| Hot key | single user floods | per-endpoint limits |

## بهترین Practices
- [ ] Lua برای atomic operations
- [ ] EXPIRE روی همهٔ rate limit keys
- [ ] per-user + per-endpoint limits
- [ ] tiered limits (free/pro/enterprise)
- [ ] monitor Redis memory
- [ ] fallback به in-memory اگر Redis down

## جمع‌بندی

Redis rate limiting را پیاده کردید.

**جلسهٔ بعدی:** session-128 — Distributed Locks

## لینک‌های مرتبط
- session-107 — algorithms
- session-126 — pub/sub (lock notifications)
- session-128 — distributed locks
- session-134 — caching layers
