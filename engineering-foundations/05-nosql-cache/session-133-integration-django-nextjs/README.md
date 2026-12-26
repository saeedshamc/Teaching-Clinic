# جلسهٔ ۱۳۳ — Integration: Django + Next.js + MongoDB + Redis

## اهداف یادگیری
- Full-stack caching architecture
- Django cache framework + Redis backend
- Next.js Route Handlers + Redis
- Cache invalidation across layers
- Multi-layer cache strategy
- When to use MongoDB vs PostgreSQL vs Redis

## پیش‌نیازها
- session-112 (DRF)، 113 (Next.js routes)، 124-125 (caching)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — Full-Stack Cache Architecture

```
Browser Cache → CDN → Next.js Route Handler → Django API → PostgreSQL
                                    ↓
                              Redis Cache ←→ MongoDB (optional)
```

**Layers:**
1. Browser: HTTP cache headers
2. CDN: edge caching
3. Next.js: route handler cache
4. Django: view-level cache
5. Redis: application cache
6. DB: query cache (Django)

## مبحث ۲ — Django + Redis

```python
# settings.py
CACHES = {
    "default": {
        "BACKEND": "django_redis.cache.RedisCache",
        "LOCATION": "redis://127.0.0.1:6379/1",
        "OPTIONS": {"CLIENT_CLASS": "django_redis.client.DefaultClient"},
    }
}
```

**Patterns:**
- `cache.get()` / `cache.set()` — simple
- `get_or_set()` — cache-aside
- `cache.delete()` — invalidation on write
- `cache.delete_pattern()` — bulk invalidation (django-redis)

## مبحث ۳ — Next.js + Redis

```typescript
// lib/cache.ts
export async function cacheGetOrSet<T>(key, fetcher, ttl) {
  const cached = await cacheGet<T>(key);
  if (cached) return cached;
  const data = await fetcher();
  await cacheSet(key, data, ttl);
  return data;
}
```

**Route handler:**
```typescript
export async function GET(request: NextRequest) {
  const data = await cacheGetOrSet(`patients:${page}`, fetchFromAPI, 60);
  return NextResponse.json(data);
}
```

## مبحث ۴ — MongoDB Integration

```python
# When to use MongoDB alongside PostgreSQL:
# - Flexible schema (user-generated content)
# - High write throughput (logs, events)
# - Document-oriented queries (nested data)
# - NOT for: transactions, complex joins, ACID requirements
```

## مبحث ۵ — کد

`src/django_app/`:
- `models.py` — Patient model
- `cache_utils.py` — cache_key, get_or_set, invalidate
- `views.py` — cached list/detail/create

`src/nextjs_app/`:
- `lib/cache.ts` — Redis client + cacheGetOrSet
- `app/api/patients/route.ts` — list + create with invalidation
- `app/api/patients/[id]/route.ts` — detail

`src/test_integration.py` — ۳ تست (cache-aside logic).

## مبحث ۶ — Cache Invalidation Strategy

```
Write → invalidate related keys → next read repopulates
Pattern-based: patients:* → delete all patient caches
Version-based: cache:v1:patients → bump version on schema change
TTL-based: short TTL for volatile data, long for stable
```

## کد
- Django + Next.js examples + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Stale data | cache not invalidated | invalidate on write |
| Cache stampede | many misses simultaneously | lock or request coalescing |
| Redis down | connection refused | fallback to DB + circuit breaker |
| Serialization error | non-JSON types | ensure JSON-serializable |
| Key collision | same key different data | namespace keys properly |

## بهترین Practices
- [ ] Namespaced keys: `app:entity:id`
- [ ] Invalidate on write (not just TTL)
- [ ] Short TTL for volatile, long for stable
- [ ] Circuit breaker for Redis failures
- [ ] Monitor cache hit rate
- [ ] Version keys for schema changes
- [ ] Don't cache sensitive data unencrypted

## جمع‌بندی

Full-stack integration را آموختید.

**جلسهٔ بعدی:** session-134 — Caching Layers & Consistency (پایان فاز ۷)

## لینک‌های مرتبط
- session-112 — DRF
- session-113 — Next.js routes
- session-124 — caching patterns
- session-125 — cache invalidation
- session-129 — sessions
