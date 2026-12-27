# تمرین‌ها — جلسهٔ ۲۰۰

## آسان

1. یک `SEOCheck` جدید برای "hreflang tags" اضافه کنید.
2. `CoreWebVitalsAnalyzer` را طوری گسترش دهید که "TTFB" را هم تحلیل کند.
3. برای `PerformanceAuditor` یک `check_multiple_pages()` متد اضافه کنید.

## متوسط

4. `SEOCrawler` را ط soi گسترش دهید که `hreflang` alternate links را هم بررسی کند.
5. یک `LighthouseParser` بسازید که JSON output از Lighthouse را parse کند.
6. برای `BeforeAfterComparison` یک `generate_chart_data()` متد اضافه کنید که داده برای نمودار آماده کند.

## سخت

7. یک `SEOTrendAnalyzer` بسازید که SEO score را در طول زمان track کند.
8. یک `PerformanceRegressionDetector` بسازید که اگر metric بیش از ۱۰٪ بدتر شد alert بدهد.
9. یک `SEOReportGenerator` بسازید که report را به PDF/HTML تبدیل کند.
