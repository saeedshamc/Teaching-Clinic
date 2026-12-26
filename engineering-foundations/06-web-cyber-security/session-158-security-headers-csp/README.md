# جلسهٔ ۱۵۸ — Security Headers & CSP

## اهداف یادگیری
- HTTP security headers (HSTS, X-Frame-Options, ...)
- Content Security Policy (CSP) عمیق
- Nonce و hash-based CSP
- CSP Report-Only mode
- Permissions Policy
- Header analysis و hardening

## پیش‌نیازها
- session-145 (output encoding)، 146 (XSS)، 147 (CSRF)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Security Headers

| Header | Purpose | Value |
|---|---|---|
| `Strict-Transport-Security` | Force HTTPS | `max-age=31536000; includeSubDomains; preload` |
| `X-Content-Type-Options` | Prevent MIME sniffing | `nosniff` |
| `X-Frame-Options` | Clickjacking protection | `DENY` (یا `SAMEORIGIN`) |
| `Referrer-Policy` | Control referrer leakage | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Disable unused browser features | `camera=(), microphone=()` |

**نکته:** `X-XSS-Protection` منسوخ شده — CSP جایگزین آن است.

## مبحث ۲ — CSP عمیق

```
Content-Security-Policy: default-src 'self';
  script-src 'self' 'nonce-abc123';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
  report-uri /csp-report
```

**Directiveها:**
- `default-src` — fallback برای directiveهای تعریف‌نشده
- `script-src` — مهم‌ترین برای XSS prevention
- `object-src 'none'` — بلاک کردن Flash/Java plugins
- `base-uri 'self'` — جلوگیری از `<base>` hijacking
- `frame-ancestors 'none'` — جایگزین مدرن X-Frame-Options

## مبحث ۳ — Nonce و Hash

```python
# Nonce: per-request random value
nonce = base64.b64encode(secrets.token_bytes(16)).decode()
# در HTML: <script nonce="abc">...</script>
# در CSP: script-src 'nonce-abc'

# Hash: برای inline scripts ثابت
hash = "'sha256-" + base64.b64encode(sha256(script).digest()) + "'"
# در CSP: script-src 'sha256-...' 'self'
```

## مبحث ۴ — Report-Only Mode

```python
# ابتدا Report-Only برای تست — سایت نمی‌شکند
Content-Security-Policy-Report-Only: ...
# بعد از رفع violations → enforce
Content-Security-Policy: ...
```

## مبحث ۵ — کد

`src/headers.py`:
- `CSPConfig` — builder برای CSP با تمام directiveها
- `SecurityHeadersMiddleware` — اضافه کردن headers به response
- `NonceProvider` — nonce generation + script hashing
- `CSPAnalyzer` — پیدا کردن ضعف در CSP
- `HSTSConfig` — HSTS builder
- `PermissionsPolicy` — feature policy builder

`src/test_headers.py` — ۹ تست.

## مبحث ۶ — CSP Development

| Stage | CSP |
|---|---|
| Development | `default-src 'self' 'unsafe-inline' 'unsafe-eval'` + Report-Only |
| Staging | `'unsafe-inline'` حذف → nonce/hash |
| Production | strict CSP + report-uri + monitoring |

## کد
- CSP builder + middleware + analyzer + nonce/hash — ۹ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Broken site | CSP too strict | Report-Only first |
| XSS bypass | `unsafe-inline` everywhere | nonce/hash |
| Clickjacking | no frame-ancestors | `frame-ancestors 'none'` |
| MIME sniffing | no nosniff | `X-Content-Type-Options` |
| HTTP downgrade | no HSTS | `Strict-Transport-Security` |

## بهترین Practices
- [ ] HSTS با max-age ≥ ۱ سال
- [ ] CSP با `default-src 'self'`
- [ ] `object-src 'none'` و `base-uri 'self'`
- [ ] Nonce/hash به جای `unsafe-inline`
- [ ] Report-Only قبل از enforce
- [ ] `report-uri` برای monitoring
- [ ] Permissions-Policy برای features استفاده‌نشده
- [ ] Test CSP با browser console

## جمع‌بندی

Security headers و CSP را به‌صورت systematic پیاده‌سازی کردید — لایهٔ دفاعی مهم در برابر XSS و clickjacking.

**جلسهٔ بعدی:** session-159 — CORS Done Right & TLS/HTTPS

## لینک‌های مرتبط
- session-146 — XSS deep dive
- session-147 — CSRF defenses
- session-93 — CORS basics (API module)
- session-160 — secrets management
