# جلسهٔ ۴ — HTTP/1.1 در عمق

## اهداف

- Request/response anatomy: request line، headers، body.
- Methodها: GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS.
- Status code دسته‌بندی‌شده (1xx–5xx) و مهم‌ترین‌ها.
- Headerهای کلیدی: Host، Content-Type، Accept، Cache-Control، Connection.
- Keep-alive و pipelining (و چرا HTTP/2 آن را بازتعریف کرد).

## پیش‌نیاز

جلسهٔ ۳

## مدت

۲ ساعت

## تئوری

### Anatomy یک request

```
POST /api/users HTTP/1.1        ← request line: method, path, version
Host: api.example.com           ← headers (name: value)
Content-Type: application/json  ← body descriptor
Content-Length: 42
Connection: keep-alive
                            ← empty line
{"name":"ali"}                 ← body
```

Response:
```
HTTP/1.1 201 Created            ← status line
Content-Type: application/json
Content-Length: 58
                            ← empty line
{"id":123,"name":"ali"}
```

### Methodها

| Method | Idempotent | Body | کاربرد |
|---|---|---|---|
| GET | ✓ | ندارد | خواندن resource |
| HEAD | ✓ | ندارد | همان GET بدون body — برای check |
| POST | ✗ | دارد | ایجاد/عملیات |
| PUT | ✓ | دارد | جایگزینی کامل |
| PATCH | ✗ | دارد | تغییر جزئی |
| DELETE | ✓ | اختیاری | حذف |
| OPTIONS | ✓ | ندارد | CORS preflight |

### Status codeها

| Code | معنی | مثال |
|---|---|---|
| 200 | OK | GET موفق |
| 201 | Created | POST ایجاد |
| 204 | No Content | DELETE موفق |
| 301/302 | redirect | جابجایی دائمی/موقت |
| 304 | Not Modified | cache hit |
| 400 | Bad Request | JSON خراب |
| 401 | Unauthorized | نیاز به auth |
| 403 | Forbidden | auth شد ولی مجوز ندارد |
| 404 | Not Found | path اشتباه |
| 405 | Method Not Allowed | GET روی endpoint فقط-POST |
| 409 | Conflict | duplicate |
| 422 | Unprocessable | validation |
| 429 | Too Many Requests | rate limit |
| 500 | Internal Error | باگ سرور |
| 502/503/504 | Bad Gateway/Unavailable/Timeout | upstream مشکل دارد |

### Keep-alive

HTTP/1.1 پیش‌فرض keep-alive است — یک TCP connection برای چند request استفاده می‌شود. `Connection: close` آن را می‌بندد. HTTP/1.1 pipelining (چند request بدون پاسخ) به‌خاطر head-of-line blocking عملاً استفاده نمی‌شود — HTTP/2 آن را با multiplexing حل کرد (جلسهٔ ۵).

## لاب

`src/lab/` — `httpbin` (پیاده‌سازی Go سبک) + `test.sh` که با curl همهٔ موارد بالا را assert می‌کند.

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## اشتباهات رایج

- ❌ استفاده از GET برای action که state را عوض می‌کند → prefetcherها/pollerها آن را می‌زنند.
- ❌ برگرداندن 200 برای خطا → client نمی‌فهمد شکست خورده.
- ❌ `Connection: close` روی همه → اتلاف handshake TCP.

## Production checklist

- [ ] status codeها معنادارند (نه همه 200)
- [ ] methodها idempotent استفاده می‌شوند
- [ ] keep-alive فعال است
- [ ] error body ساختار JSON دارد

## جمع‌بندی

- HTTP/1.1 = متن ساده request/response روی TCP.
- Methodها semantics دارند — idempotency مهم است.
- Status code = قرارداد — از آن درست استفاده کنید.

## جلسهٔ بعد

جلسهٔ ۵ — HTTP/2 و HTTP/3.

## لینک‌ها

- `engineering-foundations/` — API design
- جلسهٔ ۵ — http2-http3-quic
