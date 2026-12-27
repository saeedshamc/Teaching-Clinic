# پروژهٔ نهایی — SEO & Performance Audit برای Capstone

## شرح

یک SEO و Performance audit کامل برای سایت Clinic انجام دهید:

### الزامات
1. `SEOCrawler` — بررسی robots.txt، meta tags، sitemap
2. `CoreWebVitalsAnalyzer` — تحلیل LCP, INP, CLS, FCP, TTFB
3. `PerformanceAuditor` — budget enforcement
4. `BeforeAfterComparison` — مقایسه قبل/بعد optimization
5. `SEOPerformanceAuditor` — orchestrator با گزارش نهایی

### خروجی
- `src/seo_performance.py` — پیاده‌سازی کامل
- `src/test_seo_performance.py` — حداقل ۱۰ تست
- `SEO-PERFORMANCE-REPORT.md` — گزارش با before/after numbers

## راهنمایی

- از داده‌های real یا realistic استفاده کنید
- before/after باید حداقل ۳۰٪ improvement نشان دهد
- CWV باید در محدودهٔ "Good" باشد
- گزارش باید actionable recommendations داشته باشد
