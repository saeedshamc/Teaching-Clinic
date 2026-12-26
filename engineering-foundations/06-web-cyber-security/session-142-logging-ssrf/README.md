# جلسهٔ ۱۴۲ — Logging Failures & SSRF

## اهداف یادگیری
- A09: Security Logging & Monitoring Failures
- Structured security logging
- Auth event tracking
- A10: Server-Side Request Forgery
- SSRF protection (URL validation)
- Logging gap detection

## پیش‌نیازها
- session-136 (OWASP overview)، 141 (auth)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — Logging Failures (A09)

```
No logs = can't detect attacks = can't investigate incidents
What to log: auth events, access control, data changes, admin actions
```

**Log these events:**
- Login success/failure
- Access denied
- Data read/write/delete
- Admin actions
- Security alerts

## مبحث ۲ — SSRF (A10)

```
Server fetches URL provided by user → hits internal services
Example: fetch("http://169.254.169.254/latest/meta-data") → cloud credentials
```

## مبحث ۳ — SSRF Protection

| Defense | How |
|---|---|
| URL whitelist | Only allow known domains |
| IP blocking | Block private/loopback/link-local |
| Scheme restriction | http/https only |
| DNS rebinding protection | Resolve + verify IP |
| Network segmentation | Internal services not web-accessible |

## مبحث ۴ — کد

`src/sec_lab.py`:
- `SecurityLogger` — structured logging + alerts
- `LogEvent` — event types enum
- `SSRFProtector` — URL validation + blocking
- `detect_ssrf_patterns()` — code scanner
- `detect_logging_gaps()` — missing log detection

`src/test_sec_lab.py` — ۷ تست.

## مبحث ۵ — Logging Best Practices

```
Structured format (JSON)
Timestamps + user + IP + resource
Severity levels (DEBUG → CRITICAL)
Centralized collection (ELK, Splunk)
Alerting on suspicious patterns
Retention policy (90+ days)
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| No auth logging | log all login attempts |
| No alert on failures | threshold-based alerts |
| SSRF via redirect | validate final URL too |
| DNS rebinding | resolve hostname → check IP |
| Internal service exposed | network segmentation |

## کد
- Logger + SSRF protector + detection + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Undetected breach | no logging | implement audit trail |
| SSRF to metadata | no URL validation | whitelist + IP block |
| Cloud credential theft | metadata endpoint | block 169.254.* |
| Internal scan | SSRF to internal IPs | block private ranges |

## بهترین Practices
- [ ] Log all auth events
- [ ] Structured JSON logging
- [ ] Centralized log collection
- [ ] Alert on suspicious patterns
- [ ] URL whitelist for outbound requests
- [ ] Block private IP ranges
- [ ] Network segmentation for internal services
- [ ] Regular log review

## جمع‌بندی

Logging failures و SSRF را آموختید — فاز ۸ اول کامل شد.

**جلسهٔ بعدی:** session-143 — OWASP API Security Top 10

## لینک‌های مرتبط
- session-136 — OWASP overview (A09/A10)
- session-141 — auth logging
- session-162 — incident response (فاز ۹)
- session-163 — container hardening (فاز ۹)
