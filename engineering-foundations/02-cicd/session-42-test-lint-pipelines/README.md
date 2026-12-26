# جلسهٔ ۴۲ — Test/Lint Pipelines: Coverage و Quality Gates

## اهداف یادگیری
- test و lint stageها در pipeline
- coverage reporting و thresholds
- quality gates: pipeline fail اگر coverage/quality کم باشد
- test categories: unit، integration، e2e

## پیش‌نیازها
- session-33 تا 41

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — test pyramid در CI

```
        /\
       /e2e\         — slow, expensive
      /------\
     /  integ  \     — medium
    /------------\
   /    unit      \   — fast, cheap
  /----------------\
```

در pipeline: unit اول (سریع)، بعد integration، آخر e2e (کند).

## مبحث ۲ — coverage

```bash
# Node
npm test -- --coverage
# Python
pytest --cov=app --cov-report=xml
```

GitHub Actions coverage:
```yaml
- run: npm test -- --coverage
- uses: codecov/codecov-action@v4
  with: {files: ./coverage/lcov.info}
```

GitLab coverage:
```yaml
test:
  script: [pytest --cov=app --cov-report=xml:coverage.xml]
  coverage: '/TOTAL.*?\s+(\d+%)$/'   # regex برای parse coverage
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage.xml
```

## مبحث ۳ — quality gates

Quality gate = شرطی که pipeline را fail می‌کند اگر معیار کم باشد:

```bash
# coverage threshold
COVERAGE=$(npm test -- --coverage --coverage-reporter=json-summary | jq .total.lines.pct)
if (( $(echo "$COVERAGE < 80" | bc -l) )); then
  echo "coverage $COVERAGE% < 80%"; exit 1
fi
```

یا با ابزار:
- **SonarQube** — quality gate کامل
- **CodeQL** — security-focused
- **Codecov** — coverage + patch coverage

## مبحث ۴ — test categories در pipeline

```yaml
jobs:
  unit:
    runs-on: ubuntu-latest
    steps: [checkout, setup-node, npm test -- --grep unit]
  
  integration:
    needs: unit
    services: {postgres: {image: postgres:16, env: {...}}}
    steps: [checkout, npm test -- --grep integration]
  
  e2e:
    needs: integration
    steps: [checkout, playwright install, npx playwright test]
```

`needs:` برای ordering — unit باید pass شود قبل از integration.

## مبحث ۵ — پیاده‌سازی

`src/ci-quality.yml` — GitHub Actions با unit+integration+e2e + coverage gate.
`src/coverage-gate.py` — script برای بررسی threshold.
`src/app/` — Node app با tests.

## کد
- workflow + coverage gate + app با tests

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| coverage report نیست | flag اشتباه | `--coverage` یا `--cov` |
| flaky e2e | timing/network | retry + waitForSelector |
| integration fail | service startup | healthcheck در service |
| coverage gate too strict | threshold بالا | با تیم توافق کنید، تدریجی بالا ببرید |
| e2e slow | browser download هر بار | cache playwright browsers |

## بهترین Practices
- [ ] unit تست‌ها سریع و parallel
- [ ] coverage threshold realistic (۶۰-۸۰%)
- [ ] patch coverage برای PR (فقط کد جدید)
- [ ] flaky test = bug — fix یا quarantine
- [ ] e2e فقط برای critical paths
- [ ] quality gate قبل از merge به main

## جمع‌بندی

Test/lint pipeline با coverage و quality gate ساختید — حالا pipeline فقط «pass/fail» نیست، «good enough» را enforce می‌کند.

**جلسهٔ بعدی:** session-43 — Security Scanning Pipelines

## لینک‌های مرتبط
- session-33 — workflow basics
- session-49 — pipeline security
