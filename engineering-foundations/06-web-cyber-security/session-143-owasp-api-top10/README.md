# جلسهٔ ۱۴۳ — OWASP API Security Top 10

## اهداف یادگیری
- OWASP API Security Top 10 (2023)
- API-specific vulnerabilities
- BOLA/BOPLA differences
- Resource consumption attacks
- Business flow abuse
- API inventory management

## پیش‌نیازها
- session-136 (OWASP Top 10)، session-137 (access control)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا API Security جدا؟

```
APIs = machine-to-machine → different attack surface
No browser protections (SOP, CORS)
Direct object access common (IDOR → BOLA)
Business logic abuse easier
```

## مبحث ۲ — OWASP API Top 10 (2023)

| Rank | Category | Key Risk |
|---|---|---|
| API1 | Broken Object Level Auth (BOLA) | IDOR — access other users' data |
| API2 | Broken Authentication | Weak auth, credential stuffing |
| API3 | Broken Object Property Level Auth | Modify unauthorized fields |
| API4 | Unrestricted Resource Consumption | DoS via expensive ops |
| API5 | Broken Function Level Auth | Access admin functions |
| API6 | Unrestricted Business Flows | Coupon abuse, scalping |
| API7 | SSRF | Server fetches internal URLs |
| API8 | Security Misconfiguration | Debug endpoints, verbose errors |
| API9 | Improper Inventory | Old API versions exposed |
| API10 | Unsafe API Consumption | Trusting third-party APIs |

## مبحث ۳ — BOLA vs BOPLA

```
BOLA: GET /api/users/123 → can access ANY user's data
BOPLA: PATCH /api/users/me → can modify "role" field
Both = broken authorization, different scope
```

## مبحث ۴ — کد

`src/api_security.py`:
- `OWASP_API` enum — ۱۰ categories
- `APIVuln` — vulnerability database
- `analyze_api_endpoint()` — check endpoint security
- `api_security_report()` — batch analysis

`src/test_api_security.py` — ۸ تست.

## مبحث ۵ — Common API Vulnerabilities

```python
# API1: BOLA
GET /api/patients/123  # no ownership check → any patient

# API3: BOPLA  
PATCH /api/users/me {"role": "admin"}  # can modify role

# API4: Resource consumption
GET /api/reports/generate?format=pdf  # expensive, no limit

# API6: Business flow abuse
POST /api/coupon/redeem  # no rate limit → coupon farming
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Trust object IDs | ownership check per request |
| Allow all fields | allowlist writable properties |
| No rate limit | per-user + per-IP limits |
| Old API versions | deprecate + remove |
| Third-party trust | validate all responses |

## کد
- API analyzer + vulnerability DB + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Data breach | BOLA | object-level authz |
| Privilege escalation | BOPLA | property allowlist |
| API DoS | no rate limit | throttling + pagination |
| Business abuse | no flow protection | CAPTCHA + behavioral |

## بهترین Practices
- [ ] Object-level authz on every endpoint
- [ ] Property allowlist for writes
- [ ] Rate limit all endpoints
- [ ] Inventory all API versions
- [ ] Validate third-party responses
- [ ] Monitor for abuse patterns
- [ ] API security testing in CI

## جمع‌بندی

OWASP API Security Top 10 را آموختید.

**جلسهٔ بعدی:** session-144 — Secure SDLC

## لینک‌های مرتبط
- session-136 — OWASP Top 10 (web)
- session-137 — access control
- session-142 — SSRF protection
- session-144 — secure SDLC
