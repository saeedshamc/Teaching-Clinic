# جلسهٔ ۱۴۵ — Input Validation & Output Encoding

## اهداف یادگیری
- Input validation (whitelist approach)
- Output encoding per context (HTML/JS/URL/SQL/CSS)
- Context-aware validation
- Encoding vs sanitization
- Common validation mistakes

## پیش‌نیازها
- session-139 (injection)، 144 (SDLC)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — دو خط دفاع

```
Input Validation: reject bad data at the door
Output Encoding: make data safe for its context
Both needed — validation alone insufficient
```

## مبحث ۲ — Input Validation

| Type | Method | Example |
|---|---|---|
| Email | regex + DNS check | `user@example.com` |
| Phone | digits + length | `+1-555-123-4567` |
| UUID | format check | `550e8400-e29b-...` |
| Int | parse + range | `18 ≤ age ≤ 120` |
| Date | format + validity | `YYYY-MM-DD` |
| URL | scheme + domain | `https://` only |

## مبحث ۳ — Output Encoding

| Context | Encoding | Prevents |
|---|---|---|
| HTML | `&lt;` `&gt;` `&amp;` | XSS |
| JavaScript | `\'` `\"` `\\n` | JS injection |
| URL | `%20` `%3F` | param injection |
| SQL | `''` (prefer params) | SQLi |
| CSS | remove dangerous | CSS injection |

## مبحث ۴ — کد

`src/validation_lab.py`:
- `Validator` — email/phone/uuid/int/date/url validation
- `Encoder` — html/js/url/sql/css/json encoding
- `ContextValidator` — context-aware checks
- `detect_encoding_issues()` — missing encoding detection

`src/test_validation.py` — ۱۲ تست.

## مبحث ۵ — Validation Principles

```
Whitelist > Blacklist (allow known-good, not block known-bad)
Validate on server (never trust client)
Validate type + format + range + length
Encode for context (same data, different contexts)
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Blacklist validation | use whitelist |
| Client-side only | server-side validation |
| One encoding for all | context-specific encoding |
| Validation = sanitization | they're different |
| Trust framework escaping | verify it works |

## کد
- Validation + encoding + context-aware + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| XSS | unencoded HTML output | html_encode |
| SQLi | unencoded SQL input | parameterized queries |
| URL injection | unencoded params | url_encode |
| Data corruption | wrong encoding | context-aware |

## بهترین Practices
- [ ] Whitelist validation
- [ ] Server-side validation always
- [ ] Context-specific output encoding
- [ ] Parameterized queries (not SQL encoding)
- [ ] Framework auto-escaping verified
- [ ] Validate + encode both
- [ ] Test with malicious inputs

## جمع‌بندی

Input validation و output encoding را آموختید.

**جلسهٔ بعدی:** session-146 — XSS Deep Dive

## لینک‌های مرتبط
- session-139 — injection
- session-144 — secure SDLC
- session-146 — XSS deep dive
- session-147 — CSRF defenses
