# جلسهٔ ۱۵۲ — JWT Structure & Signing

## اهداف یادگیری
- JWT anatomy (header.payload.signature)
- Signing algorithms (HS256, RS256, ES256)
- Claims validation (exp, nbf, aud, iss)
- Common JWT attacks (alg=none, confusion)
- Key management
- JWT best practices

## پیش‌نیازها
- session-151 (tokens overview)، 150 (hashing)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — JWT Structure

```
header.payload.signature
{"alg":"HS256","typ":"JWT"}.{"sub":"user1","exp":1234567890}.signature
```

## مبحث ۲ — Algorithms

| Alg | Type | Use Case |
|---|---|---|
| **HS256** | Symmetric (shared secret) | Simple APIs |
| **RS256** | Asymmetric (private+public) | Microservices |
| **ES256** | ECDSA | Modern, shorter keys |
| **none** | No signature | NEVER USE |

## مبحث ۳ — Claims

| Claim | Purpose | Required |
|---|---|---|
| `iss` | Issuer | Recommended |
| `sub` | Subject (user ID) | Yes |
| `aud` | Audience | Recommended |
| `exp` | Expiration | Yes |
| `nbf` | Not before | Optional |
| `iat` | Issued at | Optional |
| `jti` | JWT ID | For revocation |

## مبحث ۴ — Common Attacks

| Attack | Vector | Defense |
|---|---|---|
| **alg=none** | Remove signature | Reject alg=none |
| **Algorithm confusion** | HS256→RS256 swap | Whitelist algorithms |
| **Weak secret** | Brute-force HMAC | Strong random secret |
| **Kid injection** | Path traversal in kid | Validate kid format |
| **Jku/x5u** | External key URL | Whitelist key sources |

## مبحث ۵ — کد

`src/jwt_lab.py`:
- `JWTCodec` — encode/decode with validation
- `JWTClaims` — standard claims
- `JWTValidator` — claims check + attack detection
- Algorithm whitelist enforcement
- Expiry/not-before/audience validation

`src/test_jwt.py` — ۸ تست.

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| alg=none accepted | reject explicitly |
| No algorithm whitelist | only allow expected algs |
| Long expiry | short TTL + refresh |
| Sensitive data in JWT | keep claims minimal |
| Weak HMAC secret | 256-bit random |
| No audience check | verify aud claim |

## کد
- JWT codec + validator + attack detection + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Token forgery | alg=none/weak secret | strong secret + alg whitelist |
| Privilege escalation | modified claims | signature verification |
| Token replay | stolen JWT | short expiry + jti blacklist |
| Key confusion | RS256→HS256 | algorithm pinning |

## بهترین Practices
- [ ] Use RS256/ES256 for distributed systems
- [ ] HS256 with 256-bit random secret
- [ ] Always verify signature + expiry
- [ ] Whitelist algorithms (reject none)
- [ ] Short expiry (15min access, 7day refresh)
- [ ] Include iss/aud claims
- [ ] jti for revocation tracking
- [ ] Rotate keys periodically

## جمع‌بندی

JWT structure و signing را آموختید.

**جلسهٔ بعدی:** session-153 — JWT Refresh & Revocation

## لینک‌های مرتبط
- session-151 — tokens overview
- session-153 — JWT refresh/revocation
- session-152 — OAuth/OIDC (فاز ۹)
- session-162 — security logging (فاز ۹)
