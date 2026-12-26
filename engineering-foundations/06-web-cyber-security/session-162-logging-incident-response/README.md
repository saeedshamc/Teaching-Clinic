# جلسهٔ ۱۶۲ — Logging & Incident Response

## اهداف یادگیری
- Security logging best practices
- Structured logging و redaction
- Threat detection از log patterns
- Incident response workflow
- Audit trail با tamper detection
- SIEM concepts

## پیش‌نیازها
- session-142 (logging failures)، 160 (secrets)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Security Logging

```
What to log:
- Authentication events (login, logout, failed attempts)
- Authorization decisions (access granted/denied)
- Data access (who accessed what, when)
- Admin actions (user management, config changes)
- Security events (scanning, injection attempts, anomalies)

What NOT to log:
- Passwords, tokens, secrets
- Full credit card numbers
- Personal data (PII) without need
- Session IDs (use hashed)
```

## مبحث ۲ — Structured Logging

```python
# ❌ Bad: unstructured
print(f"User {user} logged in from {ip}")

# ✅ Good: structured JSON
{
  "timestamp": "2024-01-15T10:30:00Z",
  "level": "info",
  "event": "auth.login_success",
  "user_id": "usr_123",
  "ip_address": "1.2.3.4",
  "user_agent": "Mozilla/5.0...",
  "trace_id": "abc-123"
}
```

## مبحث ۳ — Threat Detection

| Pattern | Detection |
|---|---|
| Brute force | >10 failed logins in 5 min from same IP |
| Scanning | >50 404s in 10 min from same IP |
| Data exfiltration | >100 exports in 1 hour |
| Privilege escalation | Admin actions by non-admin |
| Impossible travel | Login from distant locations in short time |

## مبحث ۴ — Incident Response

```
1. Detect → alert triggered
2. Triage → classify severity (low/medium/high/critical)
3. Contain → isolate affected systems
4. Eradicate → remove threat
5. Recover → restore normal operations
6. Post-incident → lessons learned
```

**Severity → Response time:**
- Critical: 15 min
- High: 1 hour
- Medium: 4 hours
- Low: 24 hours

## مبحث ۵ — Audit Trail

```
Entry → Hash → Chain → Verify
Each entry includes hash of previous entry
Tampering breaks the chain → detected
```

## مبحث ۶ — کد

`src/incident.py`:
- `SecurityLogger` — structured logging + redaction + Redis storage
- `ThreatDetector` — brute force, scanning, exfiltration detection
- `IncidentResponse` — incident creation, classification, timeline
- `AuditTrail` — hash-chained immutable audit log

`src/test_incident.py` — ۱۱ تست.

## مبحث ۷ — Logging Stack

```
App → Structured logs → Log aggregator (Fluentd/Logstash)
     → Storage (Elasticsearch/S3)
     → SIEM (Splunk, ELK, Datadog)
     → Alerting (PagerDuty, Slack)
     → Dashboards (Grafana)
```

## کد
- Logging + detection + incident response + audit trail — ۱۱ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Secrets in logs | no redaction | field-level redaction |
| Missed attacks | no monitoring | threat detection rules |
| Slow response | manual process | automated alerting |
| Tampered logs | no integrity | hash chaining |
| Log flooding | no sampling | rate limit logging |

## بهترین Practices
- [ ] Structured JSON logging
- [ ] Redact sensitive fields
- [ ] Centralized log aggregation
- [ ] Real-time alerting
- [ ] Immutable audit trail
- [ ] Incident response playbook
- [ ] Regular log review
- [ ] Log retention policy

## جمع‌بندی

Logging و incident response را آموختید — از structured logging تا threat detection تا audit trail.

**جلسهٔ بعدی:** session-163 — Container & Server Hardening

## لینک‌های مرتبط
- session-142 — logging failures (OWASP)
- session-160 — secrets management
- session-144 — secure SDLC
- session-164 — security testing & disclosure
