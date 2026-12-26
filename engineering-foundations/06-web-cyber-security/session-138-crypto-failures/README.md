# جلسهٔ ۱۳۸ — Cryptographic Failures (A02)

## اهداف یادگیری
- Hashing vs encryption vs encoding
- Password hashing (PBKDF2/Argon2/bcrypt)
- Symmetric encryption (AES-GCM)
- TLS configuration analysis
- Hardcoded secrets detection
- Common crypto mistakes

## پیش‌نیازها
- session-136 (OWASP overview)، مبانی Python

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — مفاهیم پایه

| Concept | Purpose | Example |
|---|---|---|
| **Hash** | One-way fingerprint | SHA-256 |
| **Encryption** | Reversible with key | AES-256-GCM |
| **Encoding** | Format conversion (NOT security) | Base64 |
| **MAC** | Integrity + authenticity | HMAC-SHA256 |

## مبحث ۲ — Password Hashing

```
WRONG: MD5/SHA1 — fast → brute-forceable
RIGHT: PBKDF2/Argon2/bcrypt — slow + salted
```

```python
# PBKDF2: 600,000 iterations (OWASP 2023)
hash = PBKDF2HMAC(SHA256, salt=os.urandom(16), iterations=600000)
```

## مبحث ۳ — Encryption

```
AES-256-GCM: authenticated encryption (confidentiality + integrity)
- 256-bit key, 96-bit IV
- Tag verifies ciphertext wasn't tampered
```

## مبحث ۴ — TLS

```
Good: TLS 1.2+ with AES-GCM, HSTS, valid cert
Bad: SSLv3, TLS 1.0, RC4, DES, 1024-bit keys
```

## مبحث ۵ — کد

`src/crypto_lab.py`:
- `hash_password()` — PBKDF2-SHA256, 600k iterations
- `verify_password()` — constant-time comparison
- `encrypt_aes_gcm()` / `decrypt_aes_gcm()` — authenticated encryption
- `analyze_tls_config()` — TLS weakness detector
- `detect_hardcoded_secrets()` — regex-based secret scanner

`src/test_crypto.py` — ۷ تست.

## مبحث ۶ — Common Mistakes

| Mistake | Why Bad | Fix |
|---|---|---|
| MD5 for passwords | fast hash → rainbow tables | PBKDF2/Argon2 |
| No salt | same password = same hash | random salt per user |
| ECB mode | leaks patterns | GCM/CBC with IV |
| Hardcoded keys | in source code | env vars / secrets manager |
| Base64 as "encryption" | trivially reversible | real encryption |
| TLS 1.0/1.1 | known vulnerabilities | TLS 1.2+ only |

## کد
- Hashing + encryption + TLS analysis + secrets detection — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Password breach | weak hashing | strong KDF + salt |
| Data exposure | no encryption | AES-GCM at rest |
| MITM | weak TLS | TLS 1.3 + HSTS |
| Secret leak | hardcoded | env vars + rotation |

## بهترین Practices
- [ ] PBKDF2 ≥600k iterations یا Argon2id
- [ ] Unique salt per password
- [ ] AES-256-GCM for data at rest
- [ ] TLS 1.2+ only, HSTS enabled
- [ ] No hardcoded secrets — use env/secrets manager
- [ ] Rotate keys regularly
- [ ] Constant-time comparison for secrets

## جمع‌بندی

Cryptographic failures را آموختید.

**جلسهٔ بعدی:** session-139 — Injection (SQL/NoSQL/Command)

## لینک‌های مرتبط
- session-136 — OWASP overview
- session-150 — password hashing deep dive (فاز ۹)
- session-159 — CORS & TLS (فاز ۹)
- session-160 — secrets management (فاز ۹)
