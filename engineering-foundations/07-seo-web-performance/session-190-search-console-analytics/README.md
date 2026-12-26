# جلسهٔ ۱۹۰ — Google Search Console & Analytics

## اهداف یادگیری
- Google Search Console setup و reports
- GA4 (Google Analytics 4) setup
- GSC performance reports
- CTR و position optimization
- SEO dashboard metrics
- Analytics event tracking

## پیش‌نیازها
- session-189 (log file analysis)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Google Search Console چیست

ابزار رایگان گوگل برای:
- دیدن اینکه سایت شما در SERP چگونه عمل می‌کند
- کدام queries شما را bring می‌کنند
- کدام pages index شده‌اند
- Errors و crawl issues
- Structured data coverage

## مبحث ۲ — GSC Setup

### Verification Methods

| Method | How | Best For |
|---|---|---|
| HTML tag | `<meta name="google-site-verification">` | Most sites |
| DNS record | TXT record | Domain property |
| Google Analytics | Existing GA | Quick setup |
| Tag Manager | Existing GTM | Quick setup |

### Key Reports

| Report | Shows | Use |
|---|---|---|
| Performance | Clicks, impressions, CTR, position | SEO monitoring |
| Coverage | Indexed pages, errors | Index health |
| Enhancements | Structured data, AMP | Rich results |
| Security | Manual actions, security issues | Penalties |
| Links | Backlinks, internal links | Link analysis |

## مبحث ۳ — GSC Performance Report

```
Clicks: 10,234
Impressions: 500,000
CTR: 2.05%
Avg Position: 15.3
```

**Key insights:**
- High impressions + low CTR = improve title/description
- Position 4-20 = optimization opportunity
- Position 1-3 = maintain and improve

## مبحث ۴ — GA4 Setup

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Link GA4 to GSC** — enables Search Console data in GA4 reports.

## مبحث ۵ — SEO Metrics Dashboard

| Metric | Source | Frequency |
|---|---|---|
| Organic clicks | GSC | Weekly |
| Organic impressions | GSC | Weekly |
| Average CTR | GSC | Weekly |
| Average position | GSC | Weekly |
| Indexed pages | GSC Coverage | Monthly |
| Crawl errors | GSC Coverage | Weekly |
| Core Web Vitals | GSC + PSI | Monthly |
| Backlinks | GSC Links | Monthly |

## مبحث ۶ — کد

`src/gsc_analytics.py`:
- `GSCProperty` — GSC property config
- `GSCReport` — GSC performance data
- `GA4Property` — GA4 config
- `SEOMetric` — SEO metrics
- `GSCAnalyzer` — analyze performance, generate setup guides
- `AnalyticsTracker` — event tracking

`src/test_gsc_analytics.py` — ۱۰ تست.

## مبحث ۷ — چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| No data in GSC | Not verified | Verify property |
| Sitemap not found | Wrong URL | Check sitemap.xml path |
| Low CTR | Poor title/description | A/B test titles |
| Position dropping | Lost rankings | Check manual actions |
| GA4 not tracking | Wrong measurement ID | Check gtag config |

## کد
- GSC/GA4 setup + analysis — ۱۰ تست پاس

## بهترین Practices
- [ ] Verify GSC property (domain recommended)
- [ ] Submit sitemap.xml
- [ ] Link GA4 to GSC
- [ ] Monitor performance weekly
- [ ] Check coverage monthly
- [ ] Track conversions in GA4
- [ ] Set up SEO dashboard
- [ ] Monitor for manual actions

## جمع‌بندی

Google Search Console و Analytics setup را آموختید — verification، reports، و SEO metrics tracking.

**جلسهٔ بعدی:** session-191 — Lighthouse & WebPageTest

## لینک‌های مرتبط
- session-189 — log file analysis
- session-191 — Lighthouse audits
- session-192 — performance budgets
- session-194 — SEO audit report
