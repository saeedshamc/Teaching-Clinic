# جلسهٔ ۱۳۶ — OWASP Top 10 Overview

## اهداف یادگیری
- OWASP Top 10 (2021) categories
- هر category با مثال واقعی
- Vulnerability scanning patterns
- Severity classification
- Mapping code → OWASP category

## پیش‌نیازها
- session-135 (threat modeling)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — OWASP Top 10 (2021)

| Rank | Category | CWE | Example |
|---|---|---|---|
| A01 | Broken Access Control | CWE-284 | IDOR, missing authz |
| A02 | Cryptographic Failures | CWE-327 | MD5 passwords, no TLS |
| A03 | Injection | CWE-89 | SQLi, command injection |
| A04 | Insecure Design | CWE-657 | Missing rate limits |
| A05 | Security Misconfiguration | CWE-16 | Debug mode, default creds |
| A06 | Vulnerable Components | CWE-1104 | Outdated libraries |
| A07 | Auth Failures | CWE-287 | Weak passwords, no MFA |
| A08 | Software Integrity | CWE-353 | Unsigned updates |
| A09 | Logging Failures | CWE-778 | No audit trail |
| A10 | SSRF | CWE-918 | Internal URL fetching |

## مبحث ۲ — هر Category با مثال

### A01 — Broken Access Control
```python
# BAD: no permission check
@app.route('/api/users/<id>')
def get_user(id):
    return User.objects.get(id=id)  # any user can access any user

# GOOD: check ownership
if user.id != id and not user.is_admin:
    return 403
```

### A03 — Injection
```python
# BAD: string concatenation
cursor.execute("SELECT * FROM users WHERE id=" + user_id)

# GOOD: parameterized query
cursor.execute("SELECT * FROM users WHERE id=%s", (user_id,))
```

### A10 — SSRF
```python
# BAD: fetch user-provided URL
requests.get(user_url)  # can hit internal services

# GOOD: whitelist allowed domains
ALLOWED = ["api.example.com"]
if urlparse(user_url).netloc not in ALLOWED:
    return 400
```

## مبحث ۳ — کد

`src/owasp10.py`:
- `OWASP2021` enum — ۱۰ categories
- `VulnPattern` — pattern DB با severity
- `scan_code()` — substring pattern matching
- `owasp_summary()` — group by category

`src/test_owasp10.py` — ۸ تست.

## مبحث ۴ — Severity

```
CRITICAL: direct exploit → data breach/RCE
HIGH: significant impact, needs conditions
MEDIUM: limited impact or hard to exploit
LOW: minimal impact
```

## مبحث ۵ — Pitfalls

| Pitfall | Fix |
|---|---|
| Only fix critical | address all severities |
| Ignore A04/A08/A09 | design + process matters |
| Scanner-only approach | manual review needed |
| No prioritization | risk-score findings |
| Treat symptoms not causes | fix root cause |

## کد
- OWASP categories + pattern scanner + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| False positives | generic patterns | refine patterns per context |
| Missed vulns | no pattern match | manual review + SAST tools |
| Over-fixing | fix everything at once | prioritize by risk |
| New OWASP version | outdated list | check owasp.org annually |

## بهترین Practices
- [ ] Know all 10 categories
- [ ] Scan code for patterns
- [ ] Prioritize by severity + exploitability
- [ ] Fix root cause not symptom
- [ ] Review on every PR
- [ ] Update knowledge yearly (new Top 10)

## جمع‌بندی

OWASP Top 10 را آموختید.

**جلسهٔ بعدی:** session-137 — Broken Access Control & Insecure Design

## لینک‌های مرتبط
- session-135 — threat modeling
- session-137 — access control deep dive
- session-139 — injection
- session-144 — secure SDLC
