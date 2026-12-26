# جلسهٔ ۱۶۱ — Supply Chain Security

## اهداف یادگیری
- Dependency vulnerabilities و auditing
- SBOM (Software Bill of Materials)
- License compliance
- Typosquatting و package impersonation
- Integrity verification (checksums)
- CI/CD integration برای dependency scanning

## پیش‌نیازها
- session-140 (vulnerable components)، 160 (secrets)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Supply Chain Attacks

```
Attack vectors:
- Compromised package (event-stream, ua-parser-js, colors.js)
- Typosquatting (reqeusts vs requests)
- Dependency confusion (internal name on public registry)
- Malicious postinstall scripts
- Compromised build pipeline
```

## مبحث ۲ — Dependency Auditing

```bash
# Python
pip audit                    # PyPA tool
safety check                 # Safety DB
bandit -r .                  # SAST (different but related)

# Node.js
npm audit                    # Built-in
yarn audit
snyk test                    # Snyk

# General
osv-scanner                  # Google's OSV database
trivy fs .                   # Aqua Security
```

## مبحث ۳ — SBOM

```
CycloneDX: JSON/XML format, components + dependencies
SPDX: Linux Foundation standard, packages + relationships
```

**Why SBOM?**
- Know exactly what's in your software
- Respond to vulnerabilities quickly
- Required for compliance (EO 14028, CRA)
- Share with customers/auditors

## مبحث ۴ — License Compliance

| Risk | Licenses | Action |
|---|---|---|
| High | GPL-3.0, AGPL, SSPL | Legal review — copyleft |
| Medium | LGPL, MPL, EPL | Review recommended |
| Low | MIT, Apache-2.0, BSD | OK |
| Unknown | No license | Treat as high risk |

## مبحث ۵ — کد

`src/supply_chain.py`:
- `DependencyAuditor` — CVE checking با version comparison
- `LicenseChecker` — license risk classification
- `SBOMGenerator` — CycloneDX + SPDX generation
- `IntegrityVerifier` — checksum verification
- `TyposquatDetector` — edit distance + pattern matching
- `SupplyChainAuditor` — comprehensive audit

`src/test_supply_chain.py` — ۱۰ تست.

## مبحث ۶ — CI/CD Integration

```yaml
# GitHub Actions
- name: Dependency audit
  run: |
    pip install pip-audit
    pip-audit --requirement requirements.txt
- name: Generate SBOM
  run: |
    pip install cyclonedx-bom
    cyclonedx-py requirements requirements.txt -o sbom.json
```

## کد
- Audit + SBOM + license + typosquat + integrity — ۱۰ تست پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Vulnerable dep | outdated package | `pip audit` + update |
| License violation | GPL in proprietary | license checker |
| Typosquat | fake package name | name verification |
| No SBOM | can't track deps | generate SBOM |
| Tampered package | modified checksum | integrity verification |

## بهترین Practices
- [ ] `pip audit` / `npm audit` در CI
- [ ] SBOM generation (CycloneDX/SPDX)
- [ ] License scanning
- [ ] Pin versions + lock files
- [ ] Verify checksums/integrity
- [ ] Review new dependencies
- [ ] Dependabot/Renovate برای updates
- [ ] Minimal dependencies (attack surface)

## جمع‌بندی

Supply chain security را آموختید — از vulnerability scanning تا SBOM تا license compliance.

**جلسهٔ بعدی:** session-162 — Logging & Incident Response

## لینک‌های مرتبط
- session-140 — vulnerable components
- session-142 — logging failures
- session-144 — secure SDLC
- session-163 — container hardening
