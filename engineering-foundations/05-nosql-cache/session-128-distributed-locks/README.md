# جلسهٔ ۱۲۸ — Distributed Locks

## اهداف یادگیری
- چرا distributed locks لازم‌اند
- SET NX PX pattern
- Fencing tokens
- Lock expiry و safety
- Release فقط توسط owner
- Lock patterns در عمل

## پیش‌نیازها
- session-127 (Redis rate limiting)، 126 (pub/sub)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Distributed Lock؟

```
Problem: multiple instances → same resource → race condition
Solution: only one instance holds lock at a time
```

**Use cases:**
- Cron job deduplication
- Inventory reservation
- Leader election
- Rate limit counter updates
- Cache stampede prevention

## مبحث ۲ — SET NX PX Pattern

```python
SET lock:resource unique_token NX PX 30000
# NX = only if not exists
# PX = expiry in milliseconds (auto-release on crash)
```

**Rules:**
- Token باید unique باشد (UUID) — نه just "1"
- Release فقط اگر token match کند (owner check)
- TTL برای crash safety

## مبحث ۳ — Fencing Tokens

```
Scenario: lock expires while holder still working → another gets lock
         → both write → corruption!

Solution: monotonically increasing token
- acquire → INCR counter → token = 5
- write with token=5
- if another acquires → token=6 → old write (token=5) rejected
```

## مبحث ۴ — کد

`src/locks.py`:

- `DistributedLock` — acquire (SET NX PX), release (owner check), extend
- `FencedLock` — fencing token با INCR counter
- `LockManager` — with_lock, try_lock patterns

`src/test_locks.py` — ۵ تست.

## مبحث ۵ — Pitfalls

| Pitfall | Why | Fix |
|---|---|---|
| Lock leak | process crash | TTL expiry |
| Wrong release | deleted someone else's lock | token check before DEL |
| Clock skew | TTL based on client time | server-side expiry |
| Long operations | lock expires mid-work | extend یا chunk work |
| Stale writes | lock expired + reacquired | fencing tokens |

## کد
- Lock + fencing + manager + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Deadlock | lock ordering | consistent lock order |
| Lock starvation | unfair scheduling | fair queue یا random backoff |
| Split brain | Redis failover | Redlock (3+ nodes) |
| Long hold time | slow critical section | minimize lock scope |

## بهترین Practices
- [ ] SET NX PX برای acquire
- [ ] UUID token برای ownership
- [ ] TTL reasonable (not too short/long)
- [ ] fencing tokens برای critical writes
- [ ] release در finally block
- [ ] try_lock برای non-blocking
- [ ] monitor lock contention

## جمع‌بندی

Distributed locks را پیاده کردید.

**جلسهٔ بعدی:** session-129 — Sessions with Redis

## لینک‌های مرتبط
- session-126 — pub/sub (lock notifications)
- session-129 — sessions
- session-128 — Redlock paper
- session-134 — caching layers
