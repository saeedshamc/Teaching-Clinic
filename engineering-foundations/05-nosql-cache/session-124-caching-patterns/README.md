# جلسهٔ ۱۲۴ — Caching Patterns

## اهداف یادگیری
- Cache-Aside (Lazy Loading)
- Write-Through
- Write-Behind (Write-Back)
- Read-Through
- کدام pattern برای چه use case
- Consistency tradeoffs

## پیش‌نیازها
- session-123 (TTL)، 108 (HTTP caching)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Pattern Comparison

| Pattern | Read | Write | Consistency | Complexity |
|---|---|---|---|---|
| **Cache-Aside** | cache → DB → populate | DB → invalidate | eventual | low |
| **Write-Through** | cache → DB | cache + DB sync | strong | medium |
| **Write-Behind** | cache → DB | cache → async DB | eventual | high |
| **Read-Through** | cache → DB (cache manages) | cache + DB sync | strong | medium |

## مبحث ۲ — Cache-Aside (most common)

```
Read:  app → cache? → hit? return : DB → populate cache → return
Write: app → DB → invalidate cache key
```

**Pros:** simple، فقط cache داده‌های خوانده‌شده
**Cons:** first read slow (cache miss)، stale data ممکن است

## مبحث ۳ — Write-Through

```
Write: app → cache + DB (synchronous)
Read:  cache → hit? return : DB → populate → return
```

**Pros:** consistency، no stale
**Cons:** write latency = DB write latency

## مبحث ۴ — Write-Behind

```
Write: app → cache (fast) → queue → async DB
Read:  cache → hit? return : DB → populate
```

**Pros:** fastest writes
**Cons:** data loss risk if crash before flush، complexity

## مبحث ۵ — کد

`src/patterns.py` — 4 patterns:
- `CacheAside` — lazy loading + invalidation
- `WriteThrough` — sync write to both
- `WriteBehind` — async write with pending queue
- `ReadThrough` — cache-managed fetching
- `Database` — simulated DB with read/write counters

`src/test_patterns.py` — ۵ تست.

## مبحث ۶ — Choosing Pattern

```
Simple app, read-heavy → Cache-Aside
Need consistency → Write-Through
High write throughput → Write-Behind (with care)
Cache library handles it → Read-Through
```

## کد
- 4 patterns + comparison test — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Cache stampede | many misses | request coalescing |
| Stale data | no invalidation | TTL + write invalidation |
| Data loss | write-behind crash | WAL یا sync flush |
| Memory waste | cache everything | selective caching |

## بهترین Practices
- [ ] Cache-Aside برای most apps
- [ ] invalidate on write (نه update)
- [ ] TTL به‌عنوان safety net
- [ ] request coalescing برای stampede
- [ ] monitor hit rate
- [ ] Write-Behind فقط با persistence

## جمع‌بندی

Caching patterns را پیاده کردید.

**جلسهٔ بعدی:** session-125 — Cache Invalidation Strategies

## لینک‌های مرتبط
- session-123 — TTL
- session-125 — invalidation
- session-108 — HTTP caching
- session-134 — caching layers
