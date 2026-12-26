# جلسهٔ ۱۴۶ — XSS Deep Dive

## اهداف یادگیری
- XSS types: Reflected, Stored, DOM
- XSS payload patterns
- HTML sanitization
- Context-specific encoding
- CSP (Content Security Policy)
- XSS prevention strategies

## پیش‌نیازها
- session-145 (validation/encoding)، 139 (injection)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — XSS Types

| Type | Vector | Persistence |
|---|---|---|
| **Reflected** | URL param → response | Non-persistent |
| **Stored** | DB → rendered page | Persistent |
| **DOM** | Client-side JS | Non-persistent |

## مبحث ۲ — Examples

```html
<!-- Reflected: search?q=<script>alert(1)</script> -->
<!-- Stored: comment field saved to DB -->
<!-- DOM: location.hash → innerHTML -->
```

## مبحث ۳ — Prevention Layers

```
1. Output Encoding (primary)
2. Input Validation (secondary)
3. CSP (defense in depth)
4. HttpOnly cookies (limit impact)
5. Trusted Types (modern browsers)
```

## مبحث ۴ — CSP

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-RANDOM';
  object-src 'none';
  base-uri 'self'
```

## مبحث ۵ — کد

`src/xss_lab.py`:
- `XSS_PATTERNS` — ۲۰+ detection patterns
- `detect_xss_payload()` — payload analyzer
- `sanitize_html()` — HTML sanitization
- `encode_for_html/js/url()` — context encoding
- `csp_policy_directives()` + `build_csp_header()` — CSP

`vuln_app/app.py` — vulnerable Flask app (3 XSS types).

`src/test_xss.py` — ۱۱ تست.

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| innerHTML with user data | textContent or sanitize |
| Encoding in wrong context | context-specific encoding |
| CSP too permissive | strict nonce-based |
| Sanitize then encode | encode output, sanitize input |
| Trust framework escaping | verify + test |

## کد
- Detection + sanitization + encoding + CSP + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Session theft | XSS → cookie steal | HttpOnly + CSP |
| Defacement | stored XSS | sanitization |
| Phishing | DOM XSS | output encoding |
| Data exfil | XSS → API calls | CSP connect-src |

## بهترین Practices
- [ ] Output encoding always
- [ ] Input validation + sanitization
- [ ] CSP with nonces
- [ ] HttpOnly + Secure cookies
- [ ] Avoid innerHTML/dangerouslySetInnerHTML
- [ ] Trusted Types where supported
- [ ] Regular XSS testing

## جمع‌بندی

XSS را عمیقاً آموختید.

**جلسهٔ بعدی:** session-147 — CSRF Defenses

## لینک‌های مرتبط
- session-145 — validation/encoding
- session-139 — injection
- session-147 — CSRF
- session-158 — security headers/CSP (فاز ۹)
