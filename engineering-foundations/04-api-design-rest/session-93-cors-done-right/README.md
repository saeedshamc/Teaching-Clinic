# جلسهٔ ۹۳ — CORS Done Right

## اهداف یادگیری
- CORS چیست و چرا وجود دارد
- preflight requests
- Access-Control-* headers
- allowed origins و credentials
- common CORS mistakes
- proper implementation

## پیش‌نیازها
- session-91 (HTTP)، 92 (headers)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — CORS چیست؟

**Cross-Origin Resource Sharing** — browser security mechanism که به frontend در domain A اجازه می‌دهد resource را از API در domain B بگیرد.

بدون CORS: browser request را block می‌کند (نه server).

## مبحث ۲ — Simple vs Preflight

**Simple requests** (no preflight):
- GET, HEAD, POST
- Content-Type: application/x-www-form-urlencoded، multipart/form-data، text/plain

**Preflight requests** (OPTIONS قبل از actual request):
- PUT, DELETE, PATCH
- Custom headers (Authorization، X-Custom)
- Content-Type: application/json

## مبحث ۳ — Headers مهم

| Header | Meaning |
|---|---|
| `Access-Control-Allow-Origin` | allowed origin(s) — **نه `*` با credentials** |
| `Access-Control-Allow-Methods` | allowed HTTP methods |
| `Access-Control-Allow-Headers` | allowed request headers |
| `Access-Control-Allow-Credentials` | allow cookies/auth |
| `Access-Control-Max-Age` | preflight cache duration |
| `Vary: Origin` | cache per origin |

## مبحث ۴ — Rules

1. **هرگز `*` با credentials استفاده نکنید** — `Access-Control-Allow-Origin: *` + `Allow-Credentials: true` invalid است
2. **Origin را validate کنید** — فقط allowed origins
3. **Vary: Origin** — برای proper caching
4. **Preflight را handle کنید** — OPTIONS request
5. **Credentials جداگانه** — cookies/auth نیاز به explicit allow

## مبحث ۵ — کد

`src/app.py` — Flask با:

- `ALLOWED_ORIGINS` set — whitelist
- `add_cors_headers` — proper headers
- `after_request` — apply به همهٔ responses
- `/data` — protected endpoint
- `/public` — public endpoint

`src/test_cors.py` — ۵ تست: allowed origin، disallowed origin، no origin، preflight، headers.

## مبحث ۶ — Debugging CORS

```
1. Check browser console — exact error
2. Verify Origin header sent
3. Check Access-Control-Allow-Origin in response
4. Preflight failing? Check OPTIONS response
5. Credentials? Check Allow-Credentials
```

## کد
- Flask app + tests — همه پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| CORS error در browser | ACAO missing یا wrong | origin را در allowed list بگذارید |
| preflight fail | OPTIONS handle نشد | automatic یا manual OPTIONS |
| credentials blocked | `*` با credentials | specific origin + Allow-Credentials |
| cache stale | Vary missing | `Vary: Origin` اضافه کنید |

## بهترین Practices
- [ ] whitelist origins — نه `*`
- [ ] `Vary: Origin` برای caching
- [ ] preflight cache با Max-Age
- [ ] credentials فقط وقتی لازم
- [ ] CORS را server-side enforce کنید (نه فقط browser)

## جمع‌بندی

CORS را با proper headers پیاده کردید — whitelist approach امن است.

**جلسهٔ بعدی:** session-94 — REST Principles و Resource Modeling

## لینک‌های مرتبط
- session-91 — HTTP basics
- session-159 — CORS و TLS (security deep dive)
- session-114 — API ecosystem (CORS در production)
