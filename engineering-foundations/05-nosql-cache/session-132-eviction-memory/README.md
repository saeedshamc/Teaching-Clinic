# جلسهٔ ۱۳۲ — Eviction & Memory Management

## اهداف یادگیری
- maxmemory و eviction policies
- LRU/LFU/TTL/random strategies
- allkeys vs volatile policies
- Memory estimation
- Choosing right policy per workload
- Monitoring memory usage

## پیش‌نیازها
- session-123 (TTL)، 130 (persistence)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا Eviction؟

```
Redis is in-memory → finite memory → must evict when full
Policy determines WHICH keys get evicted
```

## مبحث ۲ — Policies

| Policy | Scope | Algorithm |
|---|---|---|
| `noeviction` | — | Error on write (OOM) |
| `allkeys-lru` | All keys | Least Recently Used |
| `allkeys-lfu` | All keys | Least Frequently Used |
| `allkeys-random` | All keys | Random |
| `volatile-lru` | TTL'd only | LRU among expiring |
| `volatile-lfu` | TTL'd only | LFU among expiring |
| `volatile-random` | TTL'd only | Random among expiring |
| `volatile-ttl` | TTL'd only | Shortest TTL first |

## مبحث ۳ — Choosing Policy

| Workload | Policy | Why |
|---|---|---|
| Cache | `allkeys-lru` | evict least useful |
| Session store | `allkeys-lru` | sessions have natural TTL |
| Queue | `noeviction` | never lose messages |
| Rate limiter | `noeviction` | counters must persist |
| Leaderboard | `volatile-lru` | only evict TTL'd entries |

## مبحث ۴ — کد

`src/eviction_lab.py`:
- `MemorySimulator` — simulate SET/GET with eviction
- `estimate_memory_usage()` — calculate memory footprint
- `recommend_policy()` — workload → policy mapping

`src/test_eviction.py` — ۶ تست.

## مبحث ۵ — Memory Estimation

```
Per key: key_bytes + value_bytes + ~64 bytes overhead
String: length + SDS header
Hash: ~48 bytes overhead + per-field
```

**Formula:** `total ≈ Σ(key_len + value_len + 64)`

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| noeviction → OOM errors | switch to allkeys-lru for caches |
| volatile-* with no TTL keys | ensure keys have TTL |
| LFU doesn't adapt | use LRU for changing patterns |
| Memory fragmentation | `activedefrag yes` (Redis 5+) |
| Big values waste memory | compress or chunk large values |

## کد
- Simulator + estimator + recommender + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| OOM write errors | noeviction policy | change policy or add memory |
| Cache misses spike | aggressive eviction | increase maxmemory or TTL |
| Session loss | allkeys eviction | dedicated instance |
| Memory grows unbounded | no maxmemory set | set maxmemory always |

## بهترین Practices
- [ ] Always set maxmemory
- [ ] Match policy to workload
- [ ] Monitor used_memory vs maxmemory
- [ ] Set TTL on cache keys
- [ ] Use `volatile-*` when some keys must persist
- [ ] Enable `activedefrag` for fragmentation
- [ ] Alert at 80% memory usage

## جمع‌بندی

Memory management و eviction را آموختید.

**جلسهٔ بعدی:** session-133 — Integration (Django + Next.js)

## لینک‌های مرتبط
- session-123 — TTL
- session-124 — caching patterns
- session-125 — cache invalidation
- session-136 — security (session security)
