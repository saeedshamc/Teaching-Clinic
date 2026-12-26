# جلسهٔ ۱۵۴ — OTP & 2FA (TOTP)

## اهداف یادگیری
- TOTP (RFC 6238) implementation
- HOTP vs TOTP
- SMS/Email OTP risks
- Backup codes
- MFA flow design
- 2FA bypass prevention

## پیش‌نیازها
- session-153 (JWT)، 141 (auth)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — 2FA Types

| Method | Security | UX | Recommendation |
|---|---|---|---|
| **TOTP** | High | Good | Best balance |
| **SMS OTP** | Medium | Good | SIM swap risk |
| **Email OTP** | Medium | Good | Email compromise |
| **Hardware key** | Highest | Extra device | High security |
| **Backup codes** | High | Emergency | Required |

## مبحث ۲ — TOTP Algorithm

```
1. Shared secret (160-bit, base32)
2. Counter = floor(time / 30s)
3. HOTP(secret, counter) → 6-digit code
4. Verify with ±1 window (clock drift)
```

## مبحث ۳ — SMS OTP Risks

```
SIM swap → attacker receives SMS
SS7 attacks → intercept SMS
Phishing → real-time relay
→ Prefer TOTP or push notifications
```

## مبحث ۴ — کد

`src/totp_lab.py`:
- `TOTP` — RFC 6238 implementation
- `HOTP` — counter-based variant
- `SMSOTP` — SMS/email OTP with TTL
- `MFAFlow` — setup + verify + backup codes

`src/test_totp.py` — ۹ تست.

## مبحث ۵ — MFA Flow

```
Setup: generate secret → show QR → verify first code → store
Login: password → TOTP code → backup code (if needed)
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| SMS-only 2FA | prefer TOTP/hardware |
| No backup codes | generate 8-10 one-time codes |
| TOTP reuse | window=1 max, rate limit |
| Secret in URL | QR code only |
| No rate limit on verify | 3 attempts max |

## کد
- TOTP + HOTP + SMS OTP + MFA flow + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| SIM swap bypass | SMS OTP | TOTP preferred |
| Phishing relay | real-time code | WebAuthn/FIDO2 |
| Backup code theft | stored plaintext | hash backup codes |
| TOTP brute force | 6 digits | rate limit + lockout |

## بهترین Practices
- [ ] TOTP as primary 2FA
- [ ] Backup codes (hashed, one-time)
- [ ] Rate limit verification attempts
- [ ] Time window ±1 only
- [ ] Secure secret storage
- [ ] WebAuthn for high-security
- [ ] Warn on new device login
- [ ] Recovery flow tested

## جمع‌بندی

OTP و 2FA را آموختید.

**جلسهٔ بعدی:** session-155 — OAuth 2.0 & OIDC

## لینک‌های مرتبط
- session-153 — JWT refresh
- session-141 — auth management
- session-155 — OAuth/OIDC
- session-156 — RBAC/ABAC
