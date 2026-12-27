# جلسهٔ ۱۹۲ — Performance Budgets & CI Checks

## اهداف یادگیری
- Performance budgets چیست
- Bundle size limits
- Core Web Vitals budgets
- CI/CD integration
- Budget enforcement
- Regression prevention

## پیش‌نیازها
- session-191 (Lighthouse & WebPageTest)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Performance Budget چیست

Performance budget = limits برای metrics که نباید exceed شوند:

```
LCP ≤ 2.5s
INP ≤ 200ms
CLS ≤ 0.1
JS Bundle ≤ 200KB
Total Page Weight ≤ 1MB
```

**Goal:** Catch performance regressions before they reach production.

## مبحث ۲ — Budget Types

| Type | Example | Tool |
|---|---|---|
| **Timing** | LCP ≤ 2.5s | Lighthouse CI |
| **Size** | JS ≤ 200KB | Bundle analyzer |
| **Count** | Requests ≤ 100 | WebPageTest |
| **Score** | Lighthouse ≥ 90 | Lighthouse CI |

## مبحث ۳ — Performance Budget Examples

### Core Web Vitals

```json
{
  "LCP": { "limit": 2500, "unit": "ms" },
  "INP": { "limit": 200, "unit": "ms" },
  "CLS": { "limit": 0.1, "unit": "" }
}
```

### Resource Budgets

```json
{
  "jsBundle": { "limit": 200000, "unit": "bytes" },
  "cssBundle": { "limit": 50000, "unit": "bytes" },
  "totalWeight": { "limit": 1000000, "unit": "bytes" },
  "imageSize": { "limit": 500000, "unit": "bytes" }
}
```

### Request Budgets

```json
{
  "jsRequests": { "limit": 20, "unit": "count" },
  "cssRequests": { "limit": 5, "unit": "count" },
  "totalRequests": { "limit": 100, "unit": "count" }
}
```

## مبحث ۴ — Lighthouse CI Integration

```json
// lighthouserc.json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "largest-contentful-paint": ["error", {"maxNumericValue": 2500}],
        "total-blocking-time": ["error", {"maxNumericValue": 200}],
        "cumulative-layout-shift": ["error", {"maxNumericValue": 0.1}]
      }
    }
  }
}
```

## مبحث ۵ — Bundle Size Checks

```javascript
// scripts/check-bundle-size.js
const BUDGETS = {
  js: 200 * 1024,      // 200KB
  css: 50 * 1024,      // 50KB
  total: 1000 * 1024,  // 1MB
};

function checkBundleSize(distPath) {
  // Walk dist directory, sum file sizes
  // Compare against budgets
  // Exit with error if exceeded
}
```

## مبحث ۶ — CI/CD Integration

```yaml
# .github/workflows/performance.yml
name: Performance Check
on: [pull_request]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npx lhci autorun
      - run: node scripts/check-bundle-size.js
```

## مبحث ۷ — کد

`src/budget.py`:
- `BudgetMetric` — single metric with limit/current/status
- `PerformanceBudget` — collection of metrics
- `BudgetChecker` — create budgets, check Lighthouse scores, generate CI scripts

`src/test_budget.py` — ۱۱ تست.

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Budget too strict | Unrealistic limits | Start generous, tighten gradually |
| Budget too loose | Not enforcing | Set meaningful limits |
| False positives | Lab variance | Multiple runs, median |
| Budget ignored | Not in CI | Integrate in pipeline |
| No warnings | Hard limits only | Add warning thresholds |

## کد
- Performance budget manager — ۱۱ تست پاس

## بهترین Practices
- [ ] Start with generous budgets
- [ ] Tighten over time
- [ ] Add warning thresholds (80%)
- [ ] Multiple Lighthouse runs for accuracy
- [ ] Check bundle sizes in CI
- [ ] Monitor CWV budgets
- [ ] Review budgets quarterly
- [ ] Document budget rationale

## جمع‌بندی

Performance budgets و CI checks را آموختید — budget types، Lighthouse CI، و bundle size enforcement.

**جلسهٔ بعدی:** session-193 — Mobile & Accessibility as Ranking Factors

## لینک‌های مرتبط
- session-191 — Lighthouse audits
- session-177 — CWV overview
- session-194 — SEO audit report
- session-192 — performance budgets
