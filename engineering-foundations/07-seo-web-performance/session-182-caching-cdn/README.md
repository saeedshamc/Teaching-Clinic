# جلسهٔ ۱۸۲ — Caching & CDN

## اهداف یادگیری
- HTTP caching: Cache-Control, ETag, Expires
- Browser cache vs CDN cache vs server cache
- Cache strategies برای different resource types
- CDN configuration (Nginx, Cloudflare, Vercel)
- stale-while-revalidate و immutable
- Cache validation و debugging

## پیش‌نیازها
- session-181 (asset optimization)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — HTTP Caching Basics

```
First request:  Client → Server → Response + Cache headers
Cached request: Client → Browser Cache (no server request!)
```

**Cache-Control directives:**

| Directive | Meaning |
|---|---|
| `public` | Can be cached by browser + CDN |
| `private` | Browser only, not CDN |
| `max-age=N` | Cache for N seconds |
| `s-maxage=N` | CDN cache for N seconds |
| `no-cache` | Must revalidate before use |
| `no-store` | Never cache |
| `must-revalidate` | Strict cache expiry |
| `immutable` | Never revalidate (versioned assets) |
| `stale-while-revalidate=N` | Serve stale while fetching fresh |

## مبحث ۲ — Cache Strategies per Resource

| Resource | Browser | CDN | Strategy |
|---|---|---|---|
| HTML | `max-age=0, must-revalidate` | `s-maxage=60` | Fresh but CDN brief |
| CSS/JS (versioned) | `max-age=31536000, immutable` | `s-maxage=31536000` | Cache forever |
| CSS/JS (unversioned) | `max-age=3600` | `s-maxage=3600` | Short cache |
| Images (versioned) | `max-age=31536000, immutable` | `s-maxage=31536000` | Cache forever |
| Images (unversioned) | `max-age=86400, stale-while-revalidate` | `s-maxage=86400` | SWR |
| Fonts | `max-age=31536000, immutable` | `s-maxage=31536000` | Cache forever |
| API responses | `private, max-age=0` | `s-maxage=60` | Short CDN |
| Sensitive | `no-store` | Bypass | Never cache |

## مبحث ۳ — ETag و Conditional Requests

```
Client: If-None-Match: "abc123"
Server: 304 Not Modified (if unchanged)
        200 OK + new ETag (if changed)
```

ETag = hash of content. Server generates, client sends back for validation.

## مبحث ۴ — CDN Configuration

### Nginx CDN

```nginx
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=cdn:100m;

location /static/ {
    proxy_cache cdn;
    proxy_cache_valid 200 1h;
    expires 1h;
}
```

### Cloudflare Rules

```javascript
// Cache static assets
(http.request.uri.path contains "/static/") → cache, edge_ttl=86400

// Bypass HTML
(http.request.uri.path eq "/") → bypass
```

### Vercel headers

```json
{
  "headers": [{
    "source": "/static/(.*)",
    "headers": [{"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}]
  }]
}
```

## مبحث ۵ — کد

`src/cache_optimizer.py`:
- `CacheHeaders`, `CacheDirective` — header parsing
- `CacheAnalyzer` — analyze headers, recommend strategies
- `CDNConfig` — generate Nginx/Cloudflare/Vercel configs
- `CacheValidator` — ETag/Last-Modified validation

`src/test_cache_optimizer.py` — ۱۱ تست.

## مبحث ۶ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Stale content | Long max-age | Use versioned assets + immutable |
| No CDN caching | Missing s-maxage | Add s-maxage directive |
| Cache misses | no-store everywhere | Use appropriate strategies |
| ETag mismatch | Weak vs strong | Normalize comparison |
| HTML cached too long | Wrong max-age | max-age=0 + must-revalidate |

## کد
- Cache analyzer + CDN config generator — ۱۱ تست پاس

## بهترین Practices
- [ ] Versioned assets → immutable + 1 year cache
- [ ] HTML → max-age=0 + must-revalidate
- [ ] CDN → s-maxage for static assets
- [ ] Fonts/images → long cache
- [ ] Sensitive → no-store
- [ ] stale-while-revalidate for better UX
- [ ] ETag برای validation
- [ ] CDN برای global delivery

## جمع‌بندی

HTTP caching و CDN strategies را آموختید — Cache-Control، ETag، و CDN configuration.

**جلسهٔ بعدی:** session-183 — Rendering Strategies & SEO

## لینک‌های مرتبط
- session-180 — image optimization
- session-183 — rendering strategies
- session-184 — JavaScript SEO
- session-192 — performance budgets
