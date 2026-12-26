# جلسهٔ ۱۴۷ — CSRF Defenses

## اهداف یادگیری
- CSRF mechanics (cookie-based auth)
- CSRF tokens (synchronizer + double-submit)
- SameSite cookie attribute
- Origin/Referer validation
- Safe vs unsafe HTTP methods
- CSRF in SPAs/APIs

## پیش‌نیازها
- session-141 (auth/sessions)، 146 (XSS)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — CSRF چیست؟

```
Victim logged in → visits evil site → evil site submits form to victim's app
Browser sends session cookie automatically → action performed as victim
```

## مبحث ۲ — Defenses

| Defense | How | Effectiveness |
|---|---|---|
| **CSRF Token** | Hidden field + header validation | Strong |
| **SameSite Cookie** | `SameSite=Strict/Lax` | Strong (modern browsers) |
| **Origin/Referer** | Check request origin | Medium |
| **Custom Headers** | Require `X-Requested-With` | Medium |

## مبحث ۳ — CSRF Token Patterns

```
Synchronizer Token: server stores token in session → validates on submit
Double Submit Cookie: cookie + header must match → stateless
Signed Token: HMAC(session_id + timestamp) → self-contained
```

## مبحث ۴ — کد

`src/csrf_lab.py`:
- `CSRFToken` — HMAC-based token gen/validate
- `CSRFMiddleware` — request checking (safe methods, token, origin)
- `DoubleSubmitCookie` — cookie+header validation
- `generate_csrf_form/meta_tag` — HTML helpers
- `analyze_csrf_protection()` — code scanner

`src/test_csrf.py` — ۸ تست.

## مبحث ۵ — SameSite Cookies

```http
Set-Cookie: session=abc; SameSite=Strict; Secure; HttpOnly
```

| Value | Behavior |
|---|---|
| `Strict` | Never send cross-site |
| `Lax` | Send on top-level GET only |
| `None` | Send always (requires Secure) |

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Token in GET | only POST/PUT/DELETE need it |
| Token predictable | cryptographically random |
| Token reusable | per-session + expiry |
| Missing SameSite | add SameSite=Strict/Lax |
| API without CSRF | APIs use auth tokens not cookies |

## کد
- Token gen + middleware + double-submit + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Unauthorized action | CSRF attack | tokens + SameSite |
| Token theft | XSS | HttpOnly + CSP |
| Login CSRF | session fixation | validate Origin |
| API CSRF | cookie auth on API | use Bearer tokens |

## بهترین Practices
- [ ] CSRF tokens on all state-changing requests
- [ ] SameSite=Strict or Lax on cookies
- [ ] Validate Origin/Referer as backup
- [ ] Per-session tokens with expiry
- [ ] Double-submit for stateless apps
- [ ] Bearer tokens for APIs (not cookies)
- [ ] Test with CSRF PoC

## جمع‌بندی

CSRF defenses را آموختید.

**جلسهٔ بعدی:** session-148 — SSRF Defenses (deep)

## لینک‌های مرتبط
- session-141 — session management
- session-142 — SSRF basics
- session-146 — XSS
- session-152 — JWT (فاز ۹)
