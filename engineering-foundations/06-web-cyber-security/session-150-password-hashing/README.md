# جلسهٔ ۱۵۰ — Password Hashing Deep Dive

## اهداف یادگیری
- KDFs: Argon2id, bcrypt, PBKDF2, scrypt
- Why fast hashes are wrong for passwords
- Salt + iterations + memory-hard
- Hash migration strategies
- Weak hash detection
- OWASP password storage recommendations

## پیش‌نیازها
- session-138 (crypto)، 141 (auth)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Hash عادی کافی نیست؟

```
SHA-256(password) → attacker brute-forces billions/sec
Need: slow + memory-hard + salted
```

## مبحث ۲ — KDF Comparison

| KDF | Memory-Hard | Speed | Recommendation |
|---|---|---|---|
| **Argon2id** | Yes | Configurable | Best (OWASP 2023) |
| **bcrypt** | No | Adjustable cost | Widely supported |
| **scrypt** | Yes | Configurable | Good alternative |
| **PBKDF2** | No | Iterations only | Fallback |

## مبحث ۳ — Parameters (OWASP 2023)

```
Argon2id: m=19MiB, t=2, p=1 (minimum)
bcrypt: cost factor 10+ (2^10 iterations)
PBKDF2: 600,000 iterations SHA-256
scrypt: N=2^17, r=8, p=1
```

## مبحث ۴ — Migration Strategy

```
Old hash → verify → rehash with new KDF → store new
Transparent upgrade on next login
```

## مبحث ۵ — کد

`src/hash_lab.py`:
- `PasswordHasher` — argon2/bcrypt/pbkdf2/scrypt
- `WeakHashDetector` — algorithm analysis + code scanner
- All with proper salt + parameters

`src/test_hash.py` — ۶ تست.

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| SHA-256 for passwords | use KDF |
| No salt | unique salt per password |
| Too few iterations | OWASP minimums |
| Store plaintext | never |
| Hash without pepper | add server-side secret |

## کد
- Multi-KDF hasher + weak detection + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Mass password breach | weak hashing | strong KDF + salt |
| Rainbow table attack | no salt | unique salts |
| GPU brute force | fast hash | memory-hard KDF |
| Credential stuffing | reused passwords | breach check + MFA |

## بهترین Practices
- [ ] Argon2id preferred (m=19MiB, t=2, p=1)
- [ ] bcrypt cost ≥10 as fallback
- [ ] PBKDF2 ≥600k iterations
- [ ] Unique salt per password
- [ ] Pepper (server secret) optional
- [ ] Migrate old hashes on login
- [ ] Never store plaintext or reversible
- [ ] HaveIBeenPwned check

## جمع‌بندی

Password hashing را عمیقاً آموختید.

**جلسهٔ بعدی:** session-151 — Sessions vs Tokens & Cookies

## لینک‌های مرتبط
- session-138 — crypto basics
- session-141 — auth/session management
- session-152 — JWT (فاز ۹)
- session-154 — OTP/2FA (فاز ۹)
