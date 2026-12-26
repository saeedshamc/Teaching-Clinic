# جلسهٔ ۱۲۵ — Cache Invalidation Strategies

## اهداف یادگیری
- چرا cache invalidation سخت‌ترین problem است
- TTL-based invalidation
- Write-invalidate (cache-aside)
- Version-based invalidation
- Tag-based invalidation
- Event-driven invalidation

## پیش‌نیازها
- session-124 (caching patterns)، 123 (TTL)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — The Hard Problem

> "There are only two hard things in Computer Science: cache invalidation and naming things." — Phil Karlton

**Challenges:**
- Stale data (cache قدیمی‌تر از DB)
- Cascade invalidation (یک update → چند keys)
- Distributed consistency
- Race conditions

## مبحث ۲ — Strategies

| Strategy | Mechanism | Pros | Cons |
|---|---|---|---|
| **TTL** | expire after time | simple | stale data possible |
| **Write-Invalidate** | delete on write | fresh data | extra DB reads |
| **Version** | bump version key | atomic | orphaned keys |
| **Tag** | group by tag | bulk invalidate | tag management |
| **Event** | pub/sub invalidation | decoupled | complexity |

## مبحث ۳ — کد

`src/invalidation.py` — 5 strategies:

- `TTLInvalidation` — fixed expiry
- `WriteInvalidate` — DB write + cache delete
- `VersionInvalidation` — versioned keys
- `TagInvalidation` — tag-based groups
- `EventInvalidation` — pub/sub pattern

`src/test_invalidation.py` — ۵ تست.

## مبحث ۴ — Choosing Strategy

```
Simple cache → TTL
Read-heavy, write-rare → Write-Invalidate
Need atomic updates → Version
Multiple related keys → Tag
Microservices → Event-driven
```

## مبحث ۵ — Invalidation Patterns

```python
# Write-invalidate (cache-aside)
def update(key, value):
    db.set(key, value)
    cache.delete(key)  # invalidate

# Tag-based
cache.set("patient:1", data, tags=["patients", "active"])
cache.invalidate_tag("patients")  # all patient keys

# Event-driven
publish("patient.updated", "patient:1")
# subscribers invalidate related caches
```

## کد
- 5 strategies + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Stale reads | TTL too long | shorter TTL + write-invalidate |
| Cache miss storm | mass invalidation | staggered expiry |
| Orphaned keys | version bump | TTL cleanup |
| Race condition | concurrent writes | distributed lock یا versioning |
| Over-invalidation | tag too broad | fine-grained tags |

## بهترین Practices
- [ ] TTL به‌عنوان safety net همیشه
- [ ] write-invalidate برای critical data
- [ ] tag برای related keys
- [ ] event-driven برای microservices
- [ ] monitor stale data incidents
- [ ] document invalidation strategy per cache

## جمع‌بندی

Cache invalidation strategies را پیاده کردید.

**جلسهٔ بعدی:** session-126 — Redis Pub/Sub & Streams

## لینک‌های مرتبط
- session-124 — caching patterns
- session-126 — pub/sub
- session-125 — invalidation در production
- session-134 — caching layers
