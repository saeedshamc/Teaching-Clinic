# جلسهٔ ۱۳۴ — Caching Layers & Consistency (پایان فاز ۷)

## اهداف یادگیری
- Multi-layer cache architecture
- Browser → CDN → Redis → Origin cascade
- Cache consistency models
- Write strategies (through/back/aside/around)
- Cache hit rate optimization
- Invalidation propagation

## پیش‌نیازها
- session-133 (integration)، 124-125 (patterns/invalidation)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Multi-Layer Cache

```
Request → Browser Cache → CDN → Redis → Origin DB
              ↓              ↓       ↓
           (60s TTL)    (1h TTL)  (10m TTL)
```

**Each layer:**
- Faster = closer to user = shorter TTL
- Slower = further = longer TTL
- On miss: populate ALL upper layers

## مبحث ۲ — Cache Hit Cascade

```
1. Check browser → hit? return (fastest)
2. Check CDN → hit? populate browser, return
3. Check Redis → hit? populate CDN+browser, return
4. Miss everywhere → fetch origin → populate all layers
```

## مبحث ۳ — Consistency Models

| Strategy | Write path | Read path | Consistency |
|---|---|---|---|
| **Write-through** | Cache + DB | Cache | Strong |
| **Write-back** | Cache → async DB | Cache | Eventual |
| **Cache-aside** | DB → invalidate | Cache→DB | Eventual |
| **Read-through** | DB | Cache→DB | Eventual |
| **Write-around** | DB only | Cache→DB | Strong |

## مبحث ۴ — کد

`src/cache_layers.py`:
- `BrowserCache` / `CDNSim` / `RedisCache` — layer implementations
- `OriginServer` — simulated DB
- `MultiLayerCache` — cascade get + invalidate + stats
- `CacheConsistency` — ۵ write strategies
- `DictStore` — test-friendly store

`src/test_cache_layers.py` — ۵ تست.

## مبحث ۵ — Hit Rate Optimization

```
Hit rate = (total_requests - origin_requests) / total_requests
Target: > 95% for cacheable content
Monitor: per-layer hit rates
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Stale data across layers | coordinated invalidation |
| Cache stampede | request coalescing/locking |
| Inconsistent TTLs | shorter TTL on faster layers |
| Write-back data loss | durable queue for writes |
| Over-caching | don't cache personalized/volatile data |

## کد
- Multi-layer + consistency + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Low hit rate | TTL too short / keys vary | increase TTL, normalize keys |
| Stale content | invalidation missed a layer | invalidate all layers |
| Origin overload | cache bypassed | fix cache key / TTL |
| Memory pressure | caching everything | selective caching |

## بهترین Practices
- [ ] Tiered TTLs: browser < CDN < Redis < DB
- [ ] Invalidate all layers on write
- [ ] Monitor hit rate per layer
- [ ] Cache only cacheable content
- [ ] Use write-through for critical data
- [ ] Use cache-aside for most reads
- [ ] Set maxmemory on Redis
- [ ] Version keys for schema changes

## جمع‌بندی

فاز ۷ کامل شد — Multi-layer caching و consistency models را آموختید.

**فاز بعدی:** فاز ۸ — Web & Cyber Security (جلسات ۱۳۵–۱۴۹)

## لینک‌های مرتبط
- session-124 — caching patterns
- session-125 — invalidation
- session-133 — Django/Next.js integration
- session-135 — security fundamentals (فاز ۸)
