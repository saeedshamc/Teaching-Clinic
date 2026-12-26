# جلسهٔ ۱۵۱ — Sessions vs Tokens & Cookies

## اهداف یادگیری
- Session cookies vs JWT vs opaque tokens
- Cookie security attributes
- When to use each approach
- Token storage best practices
- Revocation strategies
- Auth method comparison

## پیش‌نیازها
- session-141 (auth)، 150 (password hashing)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — سه روش Auth

| Method | Storage | Scalability | Revocation |
|---|---|---|---|
| **Session Cookie** | Server-side | Needs shared store | Instant |
| **JWT** | Client-side | Stateless | Hard (short expiry) |
| **Opaque Token** | Server lookup | Needs token store | Instant |

## مبحث ۲ — Cookie Security

```http
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Strict; Max-Age=3600
```

| Attribute | Purpose |
|---|---|
| `HttpOnly` | Prevent JS access (XSS protection) |
| `Secure` | HTTPS only |
| `SameSite` | CSRF protection |
| `Max-Age` | Expiry |

## مبحث ۳ — JWT vs Session

```
JWT: stateless → no server storage → but can't revoke easily
Session: server-side → instant revocation → but needs shared store
Choose: APIs → JWT, Web apps → Session cookies
```

## مبحث ۴ — کد

`src/session_tokens.py`:
- `SessionStore` — server-side sessions
- `TokenManager` — JWT-like token create/verify
- `CookieManager` — secure cookie headers
- `AuthComparison` — method comparison
- `detect_auth_issues()` — security scanner

`src/test_session_tokens.py` — ۱۰ تست.

## مبحث ۵ — Token Storage

| Location | Risk | Recommendation |
|---|---|---|
| localStorage | XSS theft | avoid for sensitive |
| sessionStorage | XSS theft | short-lived only |
| HttpOnly cookie | safest | preferred |
| URL param | logged | never |

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| JWT in localStorage | use HttpOnly cookie |
| Long-lived tokens | short expiry + refresh |
| No revocation | blacklist or short TTL |
| Cookie without flags | HttpOnly+Secure+SameSite |
| Token in URL | never log tokens |

## کد
- Session store + token manager + cookie + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Session theft | XSS → cookie steal | HttpOnly |
| Token replay | stolen JWT | short expiry + revocation |
| CSRF | cookie auth | SameSite + tokens |
| Session fixation | predictable ID | random + rotate |

## بهترین Practices
- [ ] HttpOnly+Secure+SameSite cookies
- [ ] Short token expiry + refresh
- [ ] Server-side session for web apps
- [ ] JWT for APIs/stateless
- [ ] Token revocation strategy
- [ ] Never store tokens in localStorage
- [ ] Rotate session on privilege change

## جمع‌بندی

Sessions vs tokens را آموختید.

**جلسهٔ بعدی:** session-152 — JWT Structure & Signing

## لینک‌های مرتبط
- session-141 — session management
- session-152 — JWT deep dive
- session-153 — JWT refresh/revocation
- session-147 — CSRF
