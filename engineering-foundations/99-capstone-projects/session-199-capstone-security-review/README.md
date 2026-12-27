# جلسهٔ ۱۹۹ — Capstone: بررسی امنیتی سیستم

## اهداف یادگیری
- Security checklist جامع برای سیستم Clinic
- دسته‌بندی findings بر اساس OWASP/CWE
- Security scanning خودکار (headers, dependencies, code patterns)
- Security score calculation
- Compliance checks (GDPR, HIPAA)

## پیش‌نیازها
- فازهای ۸ و ۹ (Security) + جلسات capstone قبلی

## مدت پیشنهادی
۲ ساعت

## تئوری

### دسته‌بندی‌های Security Review

| دسته | تمرکز |
|---|---|
| Authentication | Password hashing, MFA, JWT, session |
| Authorization | RBAC, IDOR, access control |
| Input Validation | Injection, XSS, file upload, SSRF |
| Cryptography | TLS, secrets, encryption at rest |
| Session Management | Cookies, timeouts, invalidation |
| API Security | Rate limiting, CORS, versioning |
| Infrastructure | Headers, firewall, SSH, Docker |
| Dependencies | CVEs, pinned versions |
| Logging | Security events, sensitive data |
| Compliance | GDPR, HIPAA, data retention |

### OWASP Mapping

هر finding به یک یا چند مرجع مرتبط است:
- **OWASP Top 10** — دسته‌بندی آسیب‌پذیری‌های web
- **CWE** — Common Weakness Enumeration
- **OWASP API Security Top 10** — برای API-specific issues

### Security Score

```
Score = (Passed Checks / Total Checks × 100) - Penalties
Penalties = Critical×20 + High×10 + Medium×5 + Low×2
Grade: A(90+) B(80+) C(70+) D(60+) F(<60)
```

### Automated vs Manual Checks

- **Automated**: grep patterns, curl headers, dependency scanners
- **Manual**: code review, penetration testing, compliance audit
- **Hybrid**: automated scan + manual verification

## walkthrough کد

`security_review.py` شامل:
- `SecurityCheck` — آیتم‌های checklist با severity
- `SecurityChecklist` — ۴۰+ check در ۱۰ دسته
- `SecurityScanner` — اسکن headers، dependencies، code patterns
- `SecurityFinding` — یافته‌های امنیتی با CWE/OWASP mapping
- `SecurityReport` — score calculation و executive summary

## «چه چیزی خراب می‌شود»

- Password hashing با MD5 → trivial to crack
- JWT با HS256 و weak secret → token forgery
- IDOR روی patient data → دسترسی به داده‌های دیگران
- Missing security headers → XSS, clickjacking
- Database port exposed → direct access
- Secrets in git history → credential leak

## بهترین Practices و Checklist

- [ ] Password hashing با Argon2id
- [ ] JWT با RS256/ES256 و key rotation
- [ ] MFA برای admin users
- [ ] RBAC برای همهٔ resources
- [ ] Rate limiting روی همهٔ endpoints
- [ ] Security headers کامل
- [ ] TLS 1.2+ only
- [ ] Dependencies pinned و scanned
- [ ] Security events logged
- [ ] Incident response plan مستند

## خلاصه

این جلسه framework کامل security review را پیاده‌سازی کرد: ۴۰+ security check در ۱۰ دسته، automated scanners برای headers/dependencies/code، و security scoring system.

**جلسهٔ بعدی:** capstone-seo-performance — ممیزی SEO و Performance
