# جلسهٔ ۱۵۷ — API Keys, Scopes & Abuse Prevention

## اهداف یادگیری
- API key generation و storage (hashed, never plaintext)
- Scope-based access control برای APIها
- Rate limiting per key
- Key rotation و revocation
- Abuse detection (anomaly patterns)
- Least-privilege API access

## پیش‌نیازها
- session-127 (rate limiting)، 143 (API security)، 151 (auth models)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — API Key Security

```
Generate: cryptographically secure random (secrets.token_urlsafe)
Store: SHA-256 hash (never plaintext)
Format: sk_<random> — prefix identifies key type
Rotate: generate new → revoke old (grace period)
Revoke: immediate, audited
```

**Why hash?** — اگر دیتابیس لو برود، attacker کلیدهای خام را ندارد. فقط prefix `sk_` برای شناسایی نمایش داده می‌شود.

## مبحث ۲ — Scopes

| Scope | Meaning |
|---|---|
| `read` | GET requests only |
| `write` | POST/PUT/PATCH |
| `delete` | DELETE |
| `admin` | همه چیز (use sparingly) |
| `public` | بدون auth |

**Principle:** هر کلید فقط scopeهایی که نیاز دارد — least privilege.

## مبحث ۳ — Rate Limiting per Key

- Per-key quota (مثلاً ۱۰۰۰ req/hour)
- Sliding window یا fixed window
- Redis counter با TTL
- Exceed → `429 Too Many Requests` + `Retry-After`

## مبحث ۴ — Abuse Detection

```
Track: requests per key, per endpoint, per IP
Detect: high rate, endpoint scanning (>50 unique), unusual patterns
Response: alert, temporary block, require re-auth
```

## مبحث ۵ — کد

`src/api_keys.py`:
- `APIKeyManager` — generate/validate/revoke/rotate keys
- `AbuseDetector` — track requests, detect anomalies
- `ScopeEnforcer` — endpoint → scope mapping + access check
- SHA-256 hashing برای storage
- Redis-backed rate limiting (fakeredis در تست)

`src/test_api_keys.py` — ۱۰ تست.

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Storing plaintext keys | hash with SHA-256 |
| Keys without expiry | mandatory TTL یا rotation policy |
| `admin` scope everywhere | least privilege scopes |
| No rate limiting | per-key quota |
| No revocation path | admin API + audit log |
| Keys in URLs | use `Authorization: Bearer` header |

## کد
- Key gen/validate/rotate/revoke + scopes + rate limit + abuse detect — ۱۰ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Key leakage | committed to repo | secret scanning + rotate |
| Brute force | short keys | `secrets.token_urlsafe(32)` |
| Scope escalation | wildcard `*` | explicit scopes only |
| Stale keys | no expiry | TTL + rotation |
| Abuse | no monitoring | anomaly detection |

## بهترین Practices
- [ ] SHA-256 hash keys at rest
- [ ] Show only `sk_...xxxx` prefix
- [ ] Per-key scopes (least privilege)
- [ ] Per-key rate limits
- [ ] Automatic rotation (90 days)
- [ ] Immediate revocation support
- [ ] Abuse detection alerts
- [ ] Audit all key operations

## جمع‌بندی

API key lifecycle کامل را آموختید: generate → scope → rate-limit → rotate → revoke → detect abuse.

**جلسهٔ بعدی:** session-158 — Security Headers & CSP

## لینک‌های مرتبط
- session-127 — Redis rate limiting
- session-143 — API Security Top 10
- session-151 — tokens vs sessions
- session-159 — CORS & TLS
