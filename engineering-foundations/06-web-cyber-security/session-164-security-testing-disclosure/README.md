# جلسهٔ ۱۶۴ — Security Testing & Responsible Disclosure

## اهداف یادگیری
- SAST (Static Application Security Testing)
- DAST (Dynamic Application Security Testing)
- Dependency scanning
- Security test report generation
- Responsible disclosure process
- Vulnerability report templates

## پیش‌نیازها
- session-140 (vulnerable components)، 161 (supply chain)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Security Testing Pyramid

```
         /\
        /  \
       / DAST \        ← Dynamic (runtime)
      /________\
     /          \
    /   SAST     \      ← Static (code)
   /______________\
  /                \
 /  Dependency Scan  \   ← Supply chain
/____________________\
```

## مبحث ۲ — SAST Patterns

| Pattern | Risk | Example |
|---|---|---|
| SQL injection | Critical | `execute(f"...{input}...")` |
| Command injection | Critical | `os.system(user_input)` |
| XSS | High | `innerHTML = user_input` |
| Hardcoded secrets | Critical | `API_KEY = "sk-..."` |
| Weak crypto | High | `hashlib.md5()` |
| Eval/exec | Critical | `eval(user_code)` |
| Debug mode | High | `DEBUG = True` |

## مبحث ۳ — DAST Checks

- **Security headers** — HSTS, CSP, X-Frame-Options
- **CORS** — wildcard + credentials
- **Cookie flags** — Secure, HttpOnly, SameSite
- **HTTPS** — TLS version, certificate
- **Error messages** — information disclosure

## مبحث ۴ — Responsible Disclosure

```
1. Find vulnerability (ethically, on own systems)
2. Report privately to vendor (security@, bug bounty)
3. Wait for acknowledgment (72h typical)
4. Allow fix time (90 days typical, negotiable)
5. Verify fix
6. Coordinate public disclosure
7. Credit researcher (if desired)
```

**Platforms:** HackerOne, Bugcrowd, Intigriti, huntr.com

## مبحث ۵ — Vulnerability Report Template

```markdown
Title: [Type] in [Component]
Severity: Critical/High/Medium/Low

Description:
[What is the vulnerability?]

Reproduction Steps:
1. [Step 1]
2. [Step 2]
3. [Step 3]

Impact:
[What can attacker do?]

Suggested Fix:
[How to remediate?]
```

## مبحث ۶ — کد

`src/sec_testing.py`:
- `SASTScanner` — pattern-based static analysis
- `DASTScanner` — HTTP header/cookie/CORS checks
- `DependencyScanner` — requirements.txt audit
- `DisclosureTemplate` — report + email generation
- `SecurityTestRunner` — comprehensive test orchestration

`src/test_sec_testing.py` — ۱۰ تست.

## مبحث ۷ — Tools

| Type | Tools |
|---|---|
| SAST | Bandit, Semgrep, CodeQL, SonarQube |
| DAST | OWASP ZAP, Burp Suite, Nikto |
| Dependency | pip-audit, npm audit, Snyk, Trivy |
| Container | Trivy, Clair, Grype |
| Secrets | git-secrets, trufflehog, detect-secrets |

## کد
- SAST + DAST + dependency scan + disclosure — ۱۰ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| False positives | too broad patterns | tune rules |
| Missed vulns | limited patterns | combine tools |
| Public disclosure | premature | follow coordinated process |
| No fix time | unrealistic deadline | negotiate 90 days |
| Legal issues | unauthorized testing | only test own systems |

## بهترین Practices
- [ ] SAST در CI/CD pipeline
- [ ] DAST قبل از production
- [ ] Dependency scanning routine
- [ ] Security test report با severity
- [ ] Responsible disclosure process
- [ ] Bug bounty program (if applicable)
- [ ] Regular penetration testing
- [ ] Security.txt file (`/.well-known/security.txt`)

## جمع‌بندی

Security testing و responsible disclosure را آموختید — لایهٔ آخر دفاع: یافتن و گزارش آسیب‌پذیری‌ها.

**پایان فاز ۹ — Web Security II کامل شد (جلسات ۱۵۰–۱۶۴)**

## لینک‌های مرتبط
- session-140 — OWASP Top 10
- session-143 — API Security Top 10
- session-161 — supply chain security
- session-162 — logging & incident response
- session-163 — container hardening
