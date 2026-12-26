# جلسهٔ ۱۴۴ — Secure SDLC

## اهداف یادگیری
- Security throughout development lifecycle
- Security gates per phase
- SAST/DAST/pen testing integration
- Compliance requirements
- Shift-left security
- Security champion model

## پیش‌نیازها
- session-135 (threat modeling)، 136-143 (OWASP)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا Secure SDLC؟

```
Security AFTER development = expensive fixes + breaches
Security DURING development = cheaper + proactive
Shift-left: catch issues early = less costly
```

## مبحث ۲ — SDLC Phases + Security Gates

| Phase | Security Activities |
|---|---|
| **Requirements** | Threat model, compliance ID, security criteria |
| **Design** | Architecture review, crypto spec, authz design |
| **Implementation** | SAST, secure coding, dep scan, code review |
| **Testing** | DAST, pen test, OWASP checklist, security tests |
| **Deployment** | Prod config, secrets, TLS, headers, monitoring |
| **Operations** | Monitoring, IR plan, updates, training |

## مبحث ۳ — Security Gates

```
Each phase has blocking checks → can't proceed without passing
Gate = checklist + automated tools + human review
```

## مبحث ۴ — کد

`src/sdlc_lab.py`:
- `SDLPhase` enum — ۶ phases
- `SecurityGate` — checks per phase
- `SECURITY_GATES` — predefined gates
- `SDLCManager` — gate tracking + phase advancement
- `generate_sdlc_checklist()` — project-type specific

`src/test_sdlc.py` — ۶ تست.

## مبحث ۵ — Tools per Phase

| Phase | Tools |
|---|---|
| Requirements | Threat modeling tools, compliance frameworks |
| Design | Architecture review, data flow diagrams |
| Implementation | SAST (Semgrep, Bandit), dep scan (npm audit), secrets scan |
| Testing | DAST (OWASP ZAP), pen testing |
| Deployment | Config scanners, CSP generators |
| Operations | SIEM, vulnerability management |

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Security as afterthought | gates in every phase |
| Only automated tools | combine SAST + DAST + manual |
| No ownership | security champion per team |
| Checkbox compliance | actual risk assessment |
| Ignore operations | continuous monitoring |

## کد
- SDLC manager + gates + checklist + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Late security fixes | no early gates | shift-left approach |
| Compliance gaps | no requirements phase | compliance mapping |
| Tool fatigue | too many tools | integrate into CI |
| Shadow IT | no inventory | API/service discovery |

## بهترین Practices
- [ ] Security requirements in phase 1
- [ ] Threat model every feature
- [ ] SAST on every commit
- [ ] DAST before release
- [ ] Dependency scanning automated
- [ ] Security champion per team
- [ ] Incident response plan tested
- [ ] Continuous security training

## جمع‌بندی

Secure SDLC را آموختید.

**جلسهٔ بعدی:** session-145 — Input Validation & Output Encoding

## لینک‌های مرتبط
- session-135 — threat modeling
- session-136 — OWASP overview
- session-144 — secure coding practices
- session-162 — incident response (فاز ۹)
