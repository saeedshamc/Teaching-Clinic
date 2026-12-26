# جلسهٔ ۱۰۶ — API Authentication & Authorization

## اهداف یادگیری
- Authentication vs Authorization
- JWT structure و verification
- API keys برای machine-to-machine
- RBAC (Role-Based Access Control)
- Scopes و permissions
- Auth middleware pattern

## پیش‌نیازها
- session-91 تا 105 (HTTP, REST, OpenAPI)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — AuthN vs AuthZ

| | Authentication | Authorization |
|---|---|---|
| **Question** | Who are you؟ | What can you do؟ |
| **Mechanism** | JWT, API key, session | Roles, scopes, policies |
| **Result** | identity | permissions |

## مبحث ۲ — JWT

```
header.payload.signature
{"alg":"HS256","typ":"JWT"}.{"sub":"u1","role":"doctor","exp":...}.signature
```

**Claims:**
- `sub` — subject (user ID)
- `exp` — expiry timestamp
- `iat` — issued at
- `role` — user role
- `jti` — JWT ID (برای revocation)

## مبحث ۳ — API Keys

```
POST /api/v1/keys
{"client_name": "mobile-app", "scopes": ["patients:read"]}
→ {"key": "ak_abc123..."}

GET /api/v1/patients
X-API-Key: ak_abc123...
```

**Use cases:**
- Mobile apps
- Third-party integrations
- Service-to-service
- CI/CD pipelines

## مبحث ۴ — RBAC

```
Role → Permissions → Resource:Action

ADMIN: patients:*, doctors:*, appointments:*
DOCTOR: patients:read, patients:write, appointments:*
NURSE: patients:read, appointments:read/write
PATIENT: patients:read:self, appointments:read:self/write:self
VIEWER: patients:read, appointments:read
```

## مبحث ۵ — کد

`src/auth.py`:

- `jwt_sign()` / `jwt_verify()` — HS256 JWT (no external deps)
- `APIKeyManager` — create, verify, revoke, scope check
- `Role` enum + `PERMISSIONS` map
- `has_permission()` — role-based check with self-scope
- `AuthMiddleware` — authenticate + authorize

`src/test_auth.py` — ۶ تست.

## مبحث ۶ — Security Rules

| Rule | Why |
|---|---|
| Short JWT expiry | limit damage from leaked token |
| Refresh tokens | avoid frequent login |
| HTTPS only | prevent token interception |
| Never store secrets in JWT | JWT is base64, not encrypted |
| Scope principle of least privilege | minimize access |
| Revoke API keys | compromised key response |

## کد
- JWT + API keys + RBAC + middleware + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Token forgery | weak secret | strong secret + rotation |
| Expired token accepted | no exp check | verify exp claim |
| Privilege escalation | role in client | role server-side only |
| API key leak | in logs | hash keys, show once |
| Self-access bypass | no ownership check | is_self parameter |

## بهترین Practices
- [ ] JWT با short expiry (15min-1h)
- [ ] refresh tokens برای long sessions
- [ ] API keys با scopes نه blanket access
- [ ] RBAC با least privilege
- [ ] ownership check برای self-scoped resources
- [ ] HTTPS only
- [ ] token revocation list (jti)

## جمع‌بندی

AuthN/AuthZ را با JWT، API keys و RBAC پیاده کردید.

**جلسهٔ بعدی:** session-107 — Rate Limiting & Throttling

## لینک‌های مرتبط
- session-106 — security deep dive در فاز ۸
- session-107 — rate limiting
- session-112 — DRF authentication
- session-113 — Next.js auth
