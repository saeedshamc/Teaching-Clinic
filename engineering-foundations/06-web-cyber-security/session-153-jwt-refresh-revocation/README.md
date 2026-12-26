# جلسهٔ ۱۵۳ — JWT Refresh & Revocation

## اهداف یادگیری
- Access vs refresh token pattern
- Token rotation
- Revocation strategies (blacklist, short TTL)
- Logout everywhere
- Token lifecycle management
- Refresh token security

## پیش‌نیازها
- session-152 (JWT structure)، 151 (tokens)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا Refresh Tokens؟

```
Access token: short-lived (15min) → limits damage if stolen
Refresh token: long-lived (7days) → get new access tokens
Rotation: each refresh → new refresh token (one-time use)
```

## مبحث ۲ — Token Lifecycle

```
Login → access_token (15min) + refresh_token (7days)
API call → verify access_token
Expired → refresh_token → new access + new refresh
Logout → revoke refresh_token (+ access if possible)
```

## مبحث ۳ — Revocation Strategies

| Strategy | How | Trade-off |
|---|---|---|
| **Short TTL** | 15min expiry | Simple, but still usable until expiry |
| **Blacklist** | Redis store revoked JTIs | Instant, needs lookup |
| **Token version** | Increment user token_version | Invalidates all user tokens |
| **Refresh rotation** | One-time refresh tokens | Detects reuse |

## مبحث ۴ — کد

`src/jwt_mgmt.py`:
- `JWTManager` — access/refresh token lifecycle
- `create_access_token()` — short-lived JWT
- `create_refresh_token()` — long-lived + Redis store
- `verify_token()` — signature + expiry + revocation
- `revoke_token()` — JTI blacklist
- `revoke_all_user_tokens()` — logout everywhere
- `refresh_access_token()` — rotation flow
- `TokenBlacklist` — standalone blacklist

`src/test_jwt_mgmt.py` — ۷ تست.

## مبحث ۵ — Security Considerations

```
Refresh token: store hashed, rotate on use, detect reuse
Access token: keep claims minimal, short expiry
Revocation: blacklist JTI or token_version increment
Logout: revoke refresh token + blacklist access JTI
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Long-lived access tokens | 15min max |
| Reusable refresh tokens | rotate on each use |
| No revocation check | blacklist or version check |
| Refresh token in localStorage | HttpOnly cookie |
| No reuse detection | invalidate on reuse |

## کد
- JWT manager + refresh rotation + revocation + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Token theft | XSS/localStorage | HttpOnly cookie |
| Replay attack | stolen refresh | rotation + reuse detection |
| Can't logout | no revocation | blacklist JTI |
| All sessions invalid | key compromise | key rotation |

## بهترین Practices
- [ ] 15min access tokens
- [ ] 7day refresh tokens with rotation
- [ ] Refresh token in HttpOnly cookie
- [ ] Blacklist revoked JTIs
- [ ] Detect refresh token reuse
- [ ] Logout revokes refresh token
- [ ] Monitor for token anomalies
- [ ] Key rotation schedule

## جمع‌بندی

JWT refresh و revocation را آموختید.

**جلسهٔ بعدی:** session-154 — OTP & 2FA (TOTP)

## لینک‌های مرتبط
- session-152 — JWT structure
- session-151 — token storage
- session-154 — OTP/2FA
- session-155 — OAuth/OIDC
