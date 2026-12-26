# جلسهٔ ۱۰۸ — API Caching & ETags

## اهداف یادگیری
- ETag generation و validation
- Cache-Control directives
- Conditional requests (If-None-Match)
- Server-side caching
- Cache invalidation strategies
- Cache layers

## پیش‌نیازها
- session-92 (HTTP caching)، 107 (rate limiting)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Caching Layers

```
Client → CDN → API Gateway → App Cache → Database
         ↑          ↑            ↑
      browser    Redis        in-memory
```

هر لایه cache strategy متفاوت دارد.

## مبحث ۲ — ETag

```
GET /patients/1
→ 200 OK
ETag: "abc123"

GET /patients/1
If-None-Match: "abc123"
→ 304 Not Modified (بدون body)
```

**Strong vs Weak:**
- Strong: `"abc123"` — byte-identical
- Weak: `W/"abc123"` — semantically equivalent

## مبحث ۳ — Cache-Control

| Directive | Meaning |
|---|---|
| `public` | any cache can store |
| `private` | only browser cache |
| `no-cache` | must revalidate |
| `no-store` | never cache |
| `max-age=N` | fresh for N seconds |
| `s-maxage=N` | shared cache (CDN) |
| `immutable` | never changes |
| `stale-while-revalidate=N` | serve stale while fetching |

## مبحث ۴ — کد

`src/caching.py`:

- `generate_etag()` — MD5 of canonical JSON
- `CacheControl` builder — fluent API
- `ServerCache` — in-memory cache با TTL
- `ConditionalRequestHandler` — If-None-Match → 304
- `CacheInvalidator` — on_create/update/delete strategies

`src/test_caching.py` — ۵ تست.

## مبحث ۵ — Cache Invalidation

| Strategy | When | Complexity |
|---|---|---|
| TTL expiry | simple data | low |
| Invalidation on write | critical data | medium |
| Cache-aside | most common | low |
| Write-through | consistency critical | high |
| Event-driven | microservices | high |

## کد
- ETag + Cache-Control + server cache + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Stale data | no invalidation | TTL + write invalidation |
| Cache stampede | many requests miss | request coalescing |
| Memory leak | no eviction | LRU + TTL |
| User data leak | shared cache | private directive + user key |

## بهترین Practices
- [ ] ETag برای GET endpoints
- [ ] `private` برای user-specific data
- [ ] `public` + `s-maxage` برای CDN
- [ ] invalidation on write
- [ ] `immutable` برای versioned assets
- [ ] cache key شامل auth context
- [ ] monitor cache hit rate

## جمع‌بندی

API caching و ETags را پیاده کردید.

**جلسهٔ بعدی:** session-109 — API Validation

## لینک‌های مرتبط
- session-92 — HTTP caching مقدمه‌ای
- session-107 — rate limiting
- session-109 — validation
- session-114 — caching در production
