# جلسهٔ ۱۴۱ — Authentication Failures & Data Integrity

## اهداف یادگیری
- A07: Identification & Authentication Failures
- Password policy & brute-force protection
- Session management security
- Session fixation & hijacking
- HMAC data integrity
- Login attempt tracking

## پیش‌نیازها
- session-137 (access control)، 138 (crypto)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Authentication Failures

```
Weak passwords + no MFA + no lockout = brute-forceable
Session issues = hijacking/fixation
```

## مبحث ۲ — Password Policy

```
Min length: 12+ (not 8)
Complexity: upper + lower + digit + special
Common passwords: blocklist
History: prevent reuse of last N
Breach check: haveibeenpwned API
```

## مبحث ۳ — Brute-Force Protection

```
Track attempts per IP/user
Lockout after N failures (e.g., 5)
Exponential backoff
CAPTCHA after threshold
```

## مبحث ۴ — Session Security

| Threat | Defense |
|---|---|
| Fixation | Rotate session ID on login |
| Hijacking | Secure+HttpOnly+SameSite cookies |
| Timeout | Idle + absolute timeout |
| Prediction | Cryptographically random tokens |

## مبحث ۵ — Data Integrity (A08)

```
HMAC-SHA256 for message authentication
Checksums for data verification
Digital signatures for non-repudiation
```

## مبحث ۶ — کد

`src/auth_lab.py`:
- `AuthConfig` — policy configuration
- `check_password_strength()` — policy validation
- `LoginTracker` — brute-force protection
- `SessionManager` — create/validate/rotate/destroy
- `IntegrityChecker` — HMAC sign/verify
- `detect_auth_failures()` — config analysis

`src/test_auth.py` — ۷ تست.

## مبحث ۷ — Common Failures

| Failure | Example | Fix |
|---|---|---|
| Weak password | "password123" | policy enforcement |
| No MFA | password only | TOTP/WebAuthn |
| No lockout | unlimited attempts | rate limiting |
| Session fixation | same ID before/after login | rotate on auth |
| Predictable token | sequential IDs | random tokens |
| Long sessions | never expire | timeout |

## کد
- Auth lab + session manager + integrity + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Account takeover | weak auth | MFA + strong passwords |
| Brute force | no lockout | attempt tracking |
| Session theft | insecure cookies | Secure+HttpOnly flags |
| Data tampering | no integrity check | HMAC signatures |

## بهترین Practices
- [ ] Min 12 chars + complexity
- [ ] MFA for all users
- [ ] Lockout after 5 failed attempts
n- [ ] Rotate session on login
- [ ] Secure+HttpOnly+SameSite cookies
- [ ] Session timeout (idle + absolute)
- [ ] HMAC for data integrity
- [ ] Audit log auth events

## جمع‌بندی

Auth failures و data integrity را آموختید.

**جلسهٔ بعدی:** session-142 — Logging Failures & SSRF

## لینک‌های مرتبط
- session-136 — OWASP overview (A07/A08)
- session-137 — access control
- session-152 — JWT security (فاز ۹)
- session-162 — logging & incident response (فاز ۹)
