# جلسهٔ ۲۰۰ — Capstone: ممیزی SEO و Performance

## اهداف یادگیری
- Technical SEO audit کامل (robots, meta, sitemap, structured data)
- Core Web Vitals analysis (LCP, INP, CLS, FCP, TTFB)
- Performance budget enforcement
- Before/after optimization comparison
- گزارش نهایی SEO + Performance

## پیش‌نیازها
- فازهای ۱۰ و ۱۱ (SEO & Performance) + جلسات capstone قبلی

## مدت پیشنهادی
۲ ساعت

## تئوری

### Technical SEO Audit

چک‌های انجام‌شده:
- **Crawling**: robots.txt, sitemap reference, disallow rules
- **Indexing**: sitemap XML validity, URL count, lastmod dates
- **On-page**: title, meta description, canonical, H1, viewport
- **Structured data**: JSON-LD presence
- **Mobile**: viewport meta tag

### Core Web Vitals

| Metric | Good | Poor | توضیح |
|---|---|---|---|
| LCP | ≤2.5s | >4s | Largest Contentful Paint |
| INP | ≤200ms | >500ms | Interaction to Next Paint |
| CLS | ≤0.1 | >0.25 | Cumulative Layout Shift |
| FCP | ≤1.8s | >3s | First Contentful Paint |
| TTFB | ≤600ms | >1.8s | Time to First Byte |

### Performance Budget

محدودیت‌های بودجه:
- LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
- JS bundle ≤ 500KB, Images ≤ 200KB
- Total requests ≤ 50

### Before/After Comparison

مقایسهٔ metrics قبل و بعد از optimization:
- درصد تغییر برای هر metric
- overall improvement rating (excellent/good/moderate/poor)
- شناسایی regressions

## walkthrough کد

`seo_performance.py` شامل:
- `SEOCrawler` — بررسی robots.txt، meta tags، sitemap
- `CoreWebVitalsAnalyzer` — تحلیل CWV با thresholds
- `PerformanceAuditor` — budget enforcement
- `BeforeAfterComparison` — مقایسه قبل/بعد
- `SEOPerformanceAuditor` — orchestrator اصلی

## «چه چیزی خراب می‌شود»

- Missing meta description → CTR پایین در SERP
- CLS بالا → UX بد و ranking penalty
- LCP > 4s → ranking penalty
- JS bundle بزرگ → slow load
- Sitemap بدون lastmod → crawl inefficiency
- Canonical اشتباه → duplicate content

## بهترین Practices و Checklist

- [ ] همهٔ صفحات title و meta description منحصربه‌فرد دارند
- [ ] Canonical tags روی همهٔ صفحات
- [ ] Structured data (JSON-LD) معتبر
- [ ] Sitemap با lastmod dates
- [ ] CWV در محدودهٔ "Good"
- [ ] Performance budget enforced در CI
- [ ] Mobile-friendly (viewport, responsive)
- [ ] Image optimization (WebP, lazy loading)
- [ ] Before/after measurement مستند

## خلاصه

این جلسه آخرین جلسهٔ دوره بود: framework کامل SEO و Performance audit را پیاده‌سازی کرد — از technical SEO checks تا Core Web Vitals analysis و before/after comparison.

**پایان دوره:** ۲۰۰ جلسه، ۱۲ فاز، ۷ ماژول — همهٔ مباحث پوشش داده شد.
