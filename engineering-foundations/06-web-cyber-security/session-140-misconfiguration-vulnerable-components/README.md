# جلسهٔ ۱۴۰ — Security Misconfiguration & Vulnerable Components

## اهداف یادیری
- A05: Security Misconfiguration
- A06: Vulnerable & Outdated Components
- Hardening checklist
- Dependency scanning
- Config file analysis
- EOL detection

## پیش‌نیازها
- session-136 (OWASP overview)، session-138 (crypto)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — Misconfiguration چیست؟

```
Default settings + missing hardening = attack surface
Most common: debug mode, default passwords, permissive CORS, missing headers
```

## مبحث ۲ — Common Misconfigurations

| Issue | Severity | Fix |
|---|---|---|
| DEBUG=True in prod | HIGH | DEBUG=False |
| Default credentials | CRITICAL | Change immediately |
| Permissive CORS (*) | HIGH | Whitelist origins |
| Missing security headers | MEDIUM | Add CSP, HSTS |
| Directory listing | MEDIUM | Disable autoindex |
| Weak TLS (1.0/1.1) | HIGH | TLS 1.2+ only |
| Verbose errors | MEDIUM | Generic messages |
| Unnecessary services | HIGH | Disable FTP/Telnet |

## مبحث ۳ — Vulnerable Components (A06)

```
Outdated library → known CVE → exploit available
Log4Shell (2021) — one of the most impactful supply chain vulns
```

**Detection:**
- `pip audit` / `npm audit`
- OSV database
- Dependabot / Renovate

## مبحث ۴ — کد

`src/misconfig_lab.py`:
- `MISCONFIG_PATTERNS` — ۸ categories با patterns
- `scan_config_file()` — regex-based detection
- `scan_dependency_file()` — parse requirements.txt
- `check_eol_dependencies()` — EOL version detection
- `generate_hardening_checklist()` — ۱۲ item checklist

`src/test_misconfig.py` — ۸ تست.

## مبحث ۵ — Hardening Checklist

```
□ DEBUG=False
□ Strong SECRET_KEY from env
□ HTTPS only (SECURE_SSL_REDIRECT)
□ Security headers (CSP, HSTS, X-Frame)
□ Restricted CORS
□ No directory listing
□ Latest dependencies
□ Logging enabled
□ Rate limiting
□ Secrets in env vars
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Dev config in prod | environment-specific configs |
| Ignore dependency updates | automated dependency scanning |
| Manual hardening | IaC + automated checks |
| No baseline | CIS benchmarks |

## کد
- Config scanner + dependency checker + checklist — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Info leak | verbose errors | generic messages |
| Session hijack | missing cookie flags | Secure+HttpOnly+SameSite |
| Supply chain attack | outdated deps | auto-update + audit |
| CORS abuse | permissive policy | whitelist origins |

## بهترین Practices
- [ ] Automated config scanning in CI
- [ ] Dependency audit on every PR
- [ ] Hardening baseline (CIS)
- [ ] Environment separation (dev/staging/prod)
- [ ] Secrets in env vars, not code
- [ ] Regular security reviews
- [ ] Minimal services running

## جمع‌بندی

Misconfiguration و vulnerable components را آموختید.

**جلسهٔ بعدی:** session-141 — Authentication Failures & Data Integrity

## لینک‌های مرتبط
- session-136 — OWASP overview (A05/A06)
- session-137 — access control
- session-150 — password hashing (فاز ۹)
- session-161 — supply chain security (فاز ۹)
