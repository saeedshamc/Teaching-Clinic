# جلسهٔ ۴۳ — Security Scanning Pipelines

## اهداف یادگیری
- SAST (Static Application Security Testing)
- dependency/scanning (SCA — Software Composition Analysis)
- secret scanning در pipeline
- container/image scanning با Trivy
- کجا در pipeline قرار بگیرند

## پیش‌نیازها
- session-33 تا 42

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — سه دستهٔ scanner

| نوع | چه را می‌گیرد | ابزار |
|---|---|---|
| **SAST** | باگ‌های امنیتی در کد شما | CodeQL، Semgrep، Bandit |
| **SCA/dependency** | CVE در packageها | npm audit، pip-audit، Dependabot، Trivy |
| **secret** | کلید/توکن لو رفته | gitleaks، trufflehog، GitHub secret scanning |
| **image** | CVE در Docker image | Trivy، Grype |

## مبحث ۲ — GitHub Actions: security job

```yaml
security:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
      with: {fetch-depth: 0}
    # CodeQL — SAST
    - uses: github/codeql-action/init@v3
      with: {languages: javascript}
    - uses: github/codeql-action/analyze@v3
    # secrets — gitleaks
    - uses: gitleaks/gitleaks-action@v2
    # dependencies — npm audit / pip-audit
    - run: npm audit --audit-level=high
```

نکته: CodeQL نیازمند GitHub Advanced Security برای private repos است (public repos رایگان).

## مبحث ۳ — Trivy برای image scanning

```yaml
- uses: aquasecurity/trivy-action@0.28.0
  with:
    image-ref: 'myimage:latest'
    severity: 'CRITICAL,HIGH'
    exit-code: '1'    # pipeline fail اگر HIGH+ پیدا شود
```

یا filesystem scan:

```yaml
- uses: aquasecurity/trivy-action@0.28.0
  with:
    scan-type: 'fs'
    scan-ref: '.'
```

## مبحث ۴ — پیاده‌سازی محلی

چون scannerهای واقعی نیازمند سرویس/GitHub هستند، یک `dep_audit.py` می‌نویسیم که:
- `npm audit --json` یا `pip-audit` را اجرا می‌کند (اگر نصب باشند)
- در غیر این صورت fallback به بررسی دستی پکیج‌های مشکوک
- خروجی JSON را parse و severity را گزارش می‌کند

`src/secret_scan.py` را از session-35 reuse می‌کنیم.

## مبحث ۵ — کجا در pipeline؟

```
lint → unit test → SAST+depscan → build → image scan → deploy
```

- SAST/depscan **قبل از build** — اگر vuln باشد build نکنید
- image scan **بعد از build** — روی artifact نهایی
- secret scan **روی همهٔ commitها** — حتی قبل از PR

## کد
- `src/security-scan.yml` — GitHub Actions با CodeQL + Trivy + gitleaks
- `src/dep_audit.py` + tests — audit runner
- `src/secret_scan.py` — reuse

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| scan خیلی کند | full repo scan | path filters، incremental |
| false positive زیاد | ruleهای سخت | severity threshold تنظیم کنید |
| secret scan noisy | test fixtures | `.gitleaksignore` |
| CodeQL timeout | repo بزرگ | query suite محدود |
| Trivy fail روی base image | OS packages | ignore unfixed یا base image جدیدتر |

## بهترین Practices
- [ ] SAST روی هر PR
- [ ] dependency scan روی هر push
- [ ] secret scan روی همهٔ history (اولین بار)
- [ ] image scan قبل از push به registry
- [ ] severity threshold: HIGH+ fail، MEDIUM warn
- [ ] findings را ticket کنید، ignore نکنید

## جمع‌بندی

چهار نوع scanner را در pipeline پوشش دادید — SAST، dependency، secret و image.

**جلسهٔ بعدی:** session-44 — Deploy روی VPS با SSH

## لینک‌های مرتبط
- session-35 — secret scanning محلی
- session-49 — pipeline security (OIDC)
