# جلسهٔ ۱۳۵ — Security Fundamentals & Threat Modeling

## اهداف یادگیری
- Security mindset و CIA triad
- STRIDE threat modeling
- Attack surface analysis
- Risk scoring (likelihood × impact)
- Trust boundaries
- Defense in depth

## پیش‌نیازها
- session-134 (caching)، مبانی HTTP از فاز ۶

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چرا Security Fundamentals؟

```
Security is not a feature — it's a property of the whole system
Every line of code is attack surface
Threat modeling BEFORE coding > pentesting AFTER
```

## مبحث ۲ — CIA Triad

| Principle | Meaning | Example |
|---|---|---|
| **Confidentiality** | Data only readable by authorized | encryption, access control |
| **Integrity** | Data not modified unauthorized | checksums, signatures |
| **Availability** | System accessible when needed | redundancy, rate limiting |

## مبحث ۳ — STRIDE

| Category | Threat | Example |
|---|---|---|
| **S**poofing | Impersonate identity | stolen credentials, fake JWT |
| **T**ampering | Modify data | SQL injection, MITM |
| **R**epudiation | Deny action | no audit logs |
| **I**nformation Disclosure | Leak data | error messages, debug info |
| **D**enial of Service | Make unavailable | flood, resource exhaustion |
| **E**levation of Privilege | Gain unauthorized access | IDOR, broken auth |

## مبحث ۴ — Risk Scoring

```
Risk = Likelihood (1-5) × Impact (1-5)
5×5=25 CRITICAL | 4×4=16 HIGH | 3×3=9 MEDIUM | 2×2=4 LOW
```

## مبحث ۵ — کد

`src/threat_model.py`:
- `STRIDE` enum — ۶ categories
- `Threat` — risk scoring + level
- `ThreatModel` — assets, boundaries, STRIDE analysis, report
- `CIATriad` — CIA impact assessment

`src/test_threat_model.py` — ۶ تست.

## مبحث ۶ — Trust Boundaries

```
Internet → DMZ → Internal → Database
         ↑      ↑        ↑
    untrusted  semi    trusted
```

Data crossing boundaries needs validation + auth.

## مبحث ۷ — Defense in Depth

```
Layer 1: Network (firewall)
Layer 2: Application (input validation)
Layer 3: Data (encryption)
Layer 4: Monitoring (logs, alerts)
```

## مبحث ۸ — Pitfalls

| Pitfall | Fix |
|---|---|
| Security afterthought | threat model in design phase |
| Only technical controls | include process + people |
| Ignore low-risk items | defense in depth accumulates |
| No audit trail | logging + non-repudiation |
| Single point of failure | redundancy + failover |

## کد
- STRIDE model + CIA + risk scoring + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Threats missed | no systematic approach | STRIDE checklist |
| Wrong priorities | no risk scoring | likelihood × impact |
| False sense of security | only perimeter defense | defense in depth |
| Compliance ≠ security | checkbox mentality | actual risk assessment |

## بهترین Practices
- [ ] Threat model every new feature
- [ ] STRIDE checklist for each component
- [ ] Risk-score all identified threats
- [ ] Map trust boundaries explicitly
- [ ] Apply defense in depth
- [ ] Document assumptions + mitigations
- [ ] Review threat model on changes
- [ ] Include non-technical threats (social engineering)

## جمع‌بندی

Threat modeling fundamentals را آموختید.

**جلسهٔ بعدی:** session-136 — OWASP Top 10 Overview

## لینک‌های مرتبط
- session-136 — OWASP Top 10
- session-144 — secure SDLC
- session-162 — logging & incident response
- session-163 — container/server hardening
