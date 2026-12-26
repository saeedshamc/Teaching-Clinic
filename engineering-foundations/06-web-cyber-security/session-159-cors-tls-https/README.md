# جلسهٔ ۱۵۹ — CORS Done Right & TLS/HTTPS

## اهداف یادگیری
- CORS درست (نه `*` کورکورانه)
- Preflight requests
- CORS misconfigurations و attack vectors
- TLS versions و cipher suites
- HSTS و preload
- HTTPS best practices

## پیش‌نیازها
- session-93 (CORS basics)، 158 (security headers)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — CORS درست

```
❌ Access-Control-Allow-Origin: *  +  Allow-Credentials: true
✅ Access-Control-Allow-Origin: https://app.example.com  (specific)
```

**قوانین:**
- هرگز `*` با credentials استفاده نکنید
- Origin را reflect کنید نه `*`
- فقط origins واقعی و لازم را allow کنید
- `null` origin را بلاک کنید (sandboxed iframe attack)

## مبحث ۲ — Preflight

```
Browser → OPTIONS /api/data
         Origin: https://app.example.com
         Access-Control-Request-Method: DELETE

Server → 200 OK
         Access-Control-Allow-Origin: https://app.example.com
         Access-Control-Allow-Methods: GET, POST, DELETE
         Access-Control-Max-Age: 86400
```

Preflight فقط برای "non-simple" requests (custom headers, DELETE, PUT) اتفاق می‌افتد.

## مبحث ۳ — CORS Attacks

| Attack | Vector |
|---|---|
| Wildcard + credentials | `*` + cookies → any site reads data |
| Null origin | sandboxed iframe sends `Origin: null` |
| Subdomain takeover | `*.example.com` includes attacker subdomain |
| Regex bypass | flawed origin validation regex |

## مبحث ۴ — TLS/HTTPS

```
TLS 1.3: TLS_AES_256_GCM_SHA384, TLS_CHACHA20_POLY1305_SHA256
TLS 1.2: ECDHE-RSA-AES256-GCM-SHA384 (forward secrecy)
❌ TLS 1.0/1.1: deprecated, vulnerable
❌ RSA key exchange: no forward secrecy
```

## مبحث ۵ — HSTS & Preload

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

**Preload requirements:**
- HTTPS redirect for all subdomains
- HSTS max-age ≥ ۱ سال
- includeSubDomains + preload directives
- Valid certificate

## مبحث ۶ — کد

`src/cors_tls.py`:
- `CORSConfig` — explicit origin validation + header builder
- `CORSAttackSimulator` — detect misconfigurations
- `TLSConfig` — TLS version/cipher validation
- `HTTPSChecker` — check URL's TLS configuration
- `HSTSPreloadChecker` — preload eligibility

`src/test_cors_tls.py` — ۸ تست.

## مبحث ۷ — Nginx Example

```nginx
# CORS — specific origins only
map $http_origin $cors_origin {
    default "";
    "https://app.example.com" "https://app.example.com";
    "https://admin.example.com" "https://admin.example.com";
}

location /api/ {
    add_header Access-Control-Allow-Origin $cors_origin always;
    add_header Access-Control-Allow-Credentials "true" always;
    add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS" always;
    add_header Access-Control-Allow-Headers "Content-Type, Authorization" always;
    add_header Access-Control-Max-Age 86400 always;
}
```

## کد
- CORS validation + TLS config + HTTPS checker — ۸ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| CORS bypass | wildcard + credentials | specific origins |
| Data theft | null origin allowed | block `null` |
| TLS downgrade | old TLS version | min TLS 1.2 |
| No forward secrecy | RSA cipher | ECDHE cipher suites |
| HTTP accessible | no HSTS | HSTS + preload |

## بهترین Practices
- [ ] Specific origins only — never `*` with credentials
- [ ] Block `null` origin
- [ ] TLS 1.2+ minimum, prefer 1.3
- [ ] ECDHE cipher suites (forward secrecy)
- [ ] HSTS با preload
- [ ] Certificate auto-renewal (certbot)
- [ ] OCSP stapling
- [ ] Test با SSL Labs

## جمع‌بندی

CORS درست و TLS/HTTPS را آموختید — transport security و cross-origin policy.

**جلسهٔ بعدی:** session-160 — Secrets Management

## لینک‌های مرتبط
- session-93 — CORS basics
- session-158 — security headers
- session-138 — cryptographic failures
- session-161 — supply chain security
