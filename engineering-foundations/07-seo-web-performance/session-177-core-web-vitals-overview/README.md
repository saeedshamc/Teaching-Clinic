# جلسهٔ ۱۷۷ — Core Web Vitals Overview

## اهداف یادگیری
- Core Web Vitals چیست و چرا مهم است
- LCP, INP, CLS — سه metric اصلی
- Supporting metrics: FCP, TTFB, TBT
- Thresholds گوگل (good / needs improvement / poor)
- Lab data vs Field data (CrUX)
- p75 aggregation برای real user data
- Measurement tools

## پیش‌نیازها
- session-176 (schema faq/breadcrumb)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Core Web Vitals چیست

سه metric که گوگل برای page experience ranking استفاده می‌کند:

| Metric | Full Name | Measures | Threshold (good) |
|---|---|---|---|
| **LCP** | Largest Contentful Paint | Loading — بزرگ‌ترین element کی رندر می‌شود | ≤ 2.5s |
| **INP** | Interaction to Next Paint | Responsiveness — تأخیر پاسخ به interaction | ≤ 200ms |
| **CLS** | Cumulative Layout Shift | Visual stability — تغییر layout | ≤ 0.1 |

**نکته:** INP جایگزین FID (First Input Delay) شد — FID فقط first interaction را می‌سنجد، INP همه interactions را در کل session می‌سنجد.

## مبحث ۲ — Supporting Metrics

| Metric | Measures | Good | Poor |
|---|---|---|---|
| **FCP** | First Contentful Paint | ≤ 1.8s | > 3.0s |
| **TTFB** | Time to First Byte | ≤ 0.8s | > 1.8s |
| **TBT** | Total Blocking Time | ≤ 200ms | > 600ms |

TTFB مخصوصاً مهم است چون LCP به آن وابسته است — اگر سرور کند باشد، LCP بد می‌شود.

## مبحث ۳ — Lab Data vs Field Data

| | Lab Data | Field Data |
|---|---|---|
| **Source** | Lighthouse, WebPageTest | CrUX, RUM beacons |
| **Environment** | Controlled (simulated) | Real users, real devices |
| **Google uses** | ❌ No | ✅ Yes (for ranking) |
| **Tools** | Lighthouse CI | PageSpeed Insights, GSC |

**CrUX** (Chrome User Experience Report) — دادهٔ واقعی کاربران کروم که در PageSpeed Insights و Search Console دیده می‌شود. گوگل بر اساس **p75** (75th percentile) قضاوت می‌کند — یعنی ۷۵٪ کاربران باید experience خوب داشته باشند.

## مبحث ۴ — CWV Thresholds

```
LCP:    good ≤ 2.5s    needs_improvement 2.5-4s    poor > 4s
INP:    good ≤ 200ms   needs_improvement 200-500ms poor > 500ms
CLS:    good ≤ 0.1     needs_improvement 0.1-0.25  poor > 0.25
```

## مبحث ۵ — Measurement Tools

| Tool | Type | Use Case |
|---|---|---|
| Lighthouse | Lab | Dev testing, CI |
| PageSpeed Insights | Both | Lab + CrUX field data |
| Search Console | Field | CWV report per page |
| WebPageTest | Lab | Detailed waterfall |
| CrUX API | Field | Programmatic access |
| RUM beacons | Field | Custom monitoring |

## مبحث ۶ — کد

`src/cwv.py`:
- `MetricValue` — single metric با auto-rating
- `CWVReport` — complete report با overall_rating
- `FieldDataPoint` — RUM data point
- `CWVAnalyzer` — analyze_page, analyze_field_data (p75), recommendations, compare_reports
- `CWVThresholds` — threshold reference

`src/test_cwv.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| Lab good, field poor | Simulated vs real users | Trust field data |
| p75 vs average | Google uses p75 | Calculate p75 not mean |
| INP misread | FID ≠ INP | INP measures all interactions |
| CLS misread | CLS accumulates | Total layout shifts in session |
| Mobile vs desktop | Different thresholds same | Measure separately |

## کد
- CWV analyzer + thresholds + recommendations — ۱۰ تست پاس

## بهترین Practices
- [ ] Measure field data (CrUX) نه فقط lab
- [ ] Target p75 نه average
- [ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
- [ ] Mobile-first measurement
- [ ] Compare before/after با same tool
- [ ] Monitor در GSC CWV report
- [ ] Lab data برای dev, field data برای ranking

## جمع‌بندی

Core Web Vitals (LCP, INP, CLS) و نحوهٔ measurement و analysis را آموختید — پایهٔ performance optimization.

**جلسهٔ بعدی:** session-178 — LCP Fixes

## لینک‌های مرتبط
- session-180 — image optimization
- session-182 — caching & CDN
- session-191 — Lighthouse & WebPageTest
- session-192 — performance budgets
