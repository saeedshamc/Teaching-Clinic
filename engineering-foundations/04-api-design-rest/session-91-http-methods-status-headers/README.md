# جلسهٔ ۹۱ — HTTP: Methods، Status Codes، Headers

## اهداف یادگیری
- HTTP methods و semantics (safe/idempotent)
- status codes categories و رایج‌ها
- request/response headers مهم
- content types و negotiation
- ساخت REST API پایه با Flask

## پیش‌نیازها
- هیچی — اولین جلسهٔ ماژول API

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — HTTP Methods

| Method | Safe | Idempotent | Use |
|---|---|---|---|
| GET | ✅ | ✅ | read resource |
| POST | ❌ | ❌ | create / action |
| PUT | ❌ | ✅ | full replace |
| PATCH | ❌ | ❌ | partial update |
| DELETE | ❌ | ✅ | remove |
| HEAD | ✅ | ✅ | GET بدون body |
| OPTIONS | ✅ | ✅ | CORS preflight |

**Safe**: server state را تغییر نمی‌دهد.
**Idempotent**: چند بار تکرار → همان نتیجه.

## مبحث ۲ — Status Codes

| Code | Meaning | Example |
|---|---|---|
| 200 | OK | successful GET |
| 201 | Created | successful POST |
| 204 | No Content | successful DELETE |
| 400 | Bad Request | invalid input |
| 401 | Unauthorized | missing/invalid auth |
| 403 | Forbidden | authenticated but no permission |
| 404 | Not Found | resource doesn't exist |
| 409 | Conflict | duplicate/constraint violation |
| 422 | Unprocessable | validation error |
| 429 | Too Many Requests | rate limit |
| 500 | Internal Error | server bug |

## مبحث ۳ — Headers مهم

| Header | Direction | Purpose |
|---|---|---|
| `Content-Type` | request | body format (application/json) |
| `Accept` | request | wanted response format |
| `Authorization` | request | credentials (Bearer token) |
| `Location` | response | created resource URL |
| `ETag` | response | cache validator |
| `Cache-Control` | both | caching directives |
| `X-Request-Id` | both | tracing |

## مبحث ۴ — کد

`src/app.py` — Flask REST API کامل با:

- `GET /items` — list
- `GET /items/<id>` — get one (404 اگر نبود)
- `POST /items` — create (201 + validation)
- `PUT /items/<id>` — full replace
- `PATCH /items/<id>` — partial update
- `DELETE /items/<id>` — delete (204)
- `ALL /echo` — request echo برای debugging

`src/test_http.py` — ۸ تست با Flask test client.

## مبحث ۵ — Safe vs Idempotent مثال

```
GET /items/1      → safe, idempotent — هر بار همان جواب
DELETE /items/1   → idempotent — بار اول 204، بار دوم 404 ولی state همان است
POST /items      → not idempotent — هر بار item جدید
```

## کد
- Flask app + pytest tests — همه پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| 404 برای موجود | wrong id type | type converter `<int:id>` |
| 400 برای valid JSON | content-type چک | `request.get_json(silent=True)` |
| DELETE برمی‌گرداند body | 204 نباید body داشته باشد | `return "", 204` |
| PUT partial update می‌کند | semantics اشتباه | PUT = full replace، PATCH = partial |

## بهترین Practices
- [ ] GET برای reads، POST برای creates
- [ ] PUT برای full replace، PATCH برای partial
- [ ] DELETE → 204 No Content
- [ ] POST create → 201 + Location header
- [ ] validation → 400 یا 422

## جمع‌بندی

HTTP fundamentals را با Flask پیاده کردید — base برای REST sessions.

**جلسهٔ بعدی:** session-92 — HTTP Caching و Content Negotiation

## لینک‌های مرتبط
- session-94 — REST principles
- session-108 — API caching و ETags
- Django/06-rest-api — دورهٔ Django (cross-link)
