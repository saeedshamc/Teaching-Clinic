# تمرین‌ها — جلسهٔ ۱۵۸

## آسان
1. `CSPConfig` را برای `worker-src` و `manifest-src` directive هم اضافه کنید.
2. `SecurityHeadersMiddleware` را برای custom header injection (مثلاً `X-Request-ID`) هم پشتیبانی کنید.

## متوسط
3. `CSPViolationReporter` برای دریافت و ذخیرهٔ CSP violation reports بنویسید.
4. `HeaderAuditor` برای scan HTTP responses و گزارش missing/weAK headers اضافه کنید.

## سخت
5. `CSPNonceMiddleware` برای Next.js/Express که nonce را per-request تولید و inject کند پیاده کنید.
6. `ReportToEndpoint` برای CSP `report-to` directive با endpoint تعریف‌شده در `Report-To` header پیاده کنید.
