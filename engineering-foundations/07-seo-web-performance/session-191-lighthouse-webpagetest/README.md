# جلسهٔ ۱۹۱ — Lighthouse & WebPageTest Audits

## اهداف یادگیری
- Lighthouse audit categories
- Core Web Vitals در Lighthouse
- Lighthouse CI برای automation
- WebPageTest برای detailed analysis
- PageSpeed Insights
- Performance budgets

## پیش‌نیازها
- session-190 (Search Console)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Lighthouse چیست

ابزار audit خودکار گوگل برای:
- Performance
- Accessibility
- Best Practices
- SEO
- PWA (deprecated)

**Score:** 0-100 برای هر category

## مبحث ۲ — Lighthouse Categories

| Category | Weight | What it checks |
|---|---|---|
| **Performance** | Core Web Vitals | LCP, FCP, TBT, CLS, Speed Index |
| **Accessibility** | A11y | ARIA, contrast, keyboard, alt text |
| **Best Practices** | Security/UX | HTTPS, console errors, images |
| **SEO** | Search | Meta tags, crawlability, mobile |

## مبحث ۳ — Key Audits

### Performance Audits

| Audit | Metric | Good | Poor |
|---|---|---|---|
| First Contentful Paint | FCP | ≤1.8s | >3.0s |
| Largest Contentful Paint | LCP | ≤2.5s | >4.0s |
| Total Blocking Time | TBT | ≤200ms | >600ms |
| Cumulative Layout Shift | CLS | ≤0.1 | >0.25 |
| Speed Index | SI | ≤3.4s | >5.8s |
| Time to Interactive | TTI | ≤3.8s | >7.3s |

### SEO Audits

| Audit | Checks |
|---|---|
| Document has title | `<title>` exists |
| Meta description | Present and valid |
| Page has headings | H1-H6 structure |
| Link text descriptive | Not "click here" |
| Crawlable anchors | Not `href="#"` |
| robots.txt valid | Not blocking |
| hreflang valid | Correct implementation |
| Canonical valid | Points to self |
| Structured data | Valid schema |

## مبحث ۴ — Lighthouse CI

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "largest-contentful-paint": ["error", {"maxNumericValue": 2500}]
      }
    }
  }
}
```

**Use in CI/CD:** Fail build if performance regresses.

## مبحث ۵ — WebPageTest

Advanced testing با:
- Real browsers (not just Chrome)
- Multiple locations
- Connection throttling
- Video playback
- Waterfall analysis
- Filmstrip view

**Test IDs:** Each test gets unique ID for comparison.

## مبحث ۶ — PageSpeed Insights

Combines:
- **Lab data** (Lighthouse) — controlled test
- **Field data** (CrUX) — real user data

```
Lab: Lighthouse score
Field: CrUX p75 data
```

## مبحث ۷ — کد

`src/audit_tools.py`:
- `LighthouseAudit` — single audit result
- `LighthouseReport` — complete report
- `WebPageTestResult` — WPT data
- `AuditAnalyzer` — analyze reports, generate configs, compare runs

`src/test_audit_tools.py` — ۹ تست.

## مبحث ۸ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Score varies | Lab variance | Run multiple times, use median |
| Lab ≠ field | Simulated vs real | Check both lab and CrUX |
| Performance drops | Recent changes | Use Lighthouse CI to catch |
| Accessibility fails | Missing alt text | Fix a11y issues |
| SEO fails | Meta tags missing | Add required tags |

## کد
- Lighthouse/WPT analyzer — ۹ تست پاس

## بهترین Practices
- [ ] Run Lighthouse locally before deploy
- [ ] Use Lighthouse CI in pipeline
- [ ] Check both lab and field data
- [ ] Multiple runs for accurate score
- [ ] Compare before/after changes
- [ ] Monitor CrUX field data
- [ ] Set performance budgets
- [ ] Test on mobile + desktop

## جمع‌بندی

Lighthouse و WebPageTest audits را آموختید — categories، metrics، و CI integration.

**جلسهٔ بعدی:** session-192 — Performance Budgets & CI Checks

## لینک‌های مرتبط
- session-177 — CWV overview
- session-190 — Search Console
- session-192 — performance budgets
- session-194 — SEO audit report
