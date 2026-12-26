# جلسهٔ ۹۲ — HTTP Caching و Content Negotiation

## اهداف یادگیری
- Cache-Control directives
- ETag و If-None-Match (conditional requests)
- Last-Modified و If-Modified-Since
- 304 Not Modified
- Content negotiation با Accept header
- no-store vs no-cache vs must-revalidate

## پیش‌نیازها
- session-91 (HTTP basics)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا Caching؟

- کاهش latency برای client
- کاهش load روی server
- bandwidth saving
- CDN friendliness

## مبحث ۲ — Cache-Control

| Directive | Meaning |
|---|---|
| `public` | هر cache (browser, CDN) می‌تواند ذخیره کند |
| `private` | فقط browser cache |
| `no-store` | هیچ cacheای ذخیره نکند |
| `no-cache` | cache کند ولی قبل استفاده revalidate کند |
| `max-age=N` | N ثانیه fresh است |
| `must-revalidate` | بعد از expiry باید revalidate |

## مبحث ۳ — ETag (Entity Tag)

```python
body = json.dumps(data, sort_keys=True)
etag = hashlib.md5(body.encode()).hexdigest()

if request.headers.get("If-None-Match") == f'"{etag}"':
    return "", 304  # Not Modified

resp.headers["ETag"] = f'"{etag}"'
resp.headers["Cache-Control"] = "public, max-age=60"
```

**Flow**:
1. First request → 200 + ETag + body
2. Second request → `If-None-Match: "abc"` → server checksum → match → **304** بدون body

## مبحث ۴ — Last-Modified

```python
last_mod = email.utils.formatdate(timestamp, usegmt=True)
if request.headers.get("If-Modified-Since") == last_mod:
    return "", 304
resp.headers["Last-Modified"] = last_mod
```

## مبحث ۵ — Content Negotiation

```python
accept = request.headers.get("Accept", "")
if "application/xml" in accept:
    return xml_response
return json_response
```

| Accept | Response |
|---|---|
| `application/json` | JSON |
| `application/xml` | XML |
| `text/html` | HTML |
| `*/*` | default (JSON) |

## مبحث ۶ — کد

`src/app.py` — Flask با:

- `/cached` — ETag + Cache-Control
- `/no-cache` — no-store
- `/negotiated` — Accept-based JSON/XML
- `/last-modified` — Last-Modified caching

`src/test_caching.py` — ۶ تست.

## مبحث ۷ — Validation vs Caching

- **ETag**: strong validator — exact match
- **Last-Modified**: weak validator — second precision
- **Cache-Control**: freshness بدون revalidation

## کد
- Flask app + tests — همه پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| 304 همیشه | ETag static | ETag را از content hash بگیرید |
| stale data | max-age زیاد | appropriate max-age |
| content-type غلط | Accept parse ناقص | check substring |
| If-None-Match mismatch | quotes | strip quotes یا exact match |

## بهترین Practices
- [ ] ETag برای dynamic content
- [ ] Cache-Control برای static assets
- [ ] no-store برای sensitive data
- [ ] must-revalidate برای critical freshness
- [ ] Accept header برای format negotiation

## جمع‌بندی

HTTP caching و content negotiation را پیاده کردید — برای performance critical.

**جلسهٔ بعدی:** session-93 — CORS Done Right

## لینک‌های مرتبط
- session-91 — HTTP basics
- session-108 — API caching (ETag deep dive)
- session-159 — CORS و TLS (security module)
