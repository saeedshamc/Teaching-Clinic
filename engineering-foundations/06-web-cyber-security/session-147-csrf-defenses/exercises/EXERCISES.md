# تمرین‌ها — جلسهٔ ۱۴۷

## آسان
1. `CSRFToken` را برای `rotate_token` (new token per request) هم اضافه کنید.
2. `CSRFMiddleware` را برای `exempt_paths` (skip CSRF for specific endpoints) هم پیاده کنید.

## متوسط
3. `CSRFStore` برای Redis-backed token storage بنویسید.
4. `SameSiteAnalyzer` برای check cookie attributes در responses اضافه کنید.

## سخت
5. `CSRFAttackSimulator` برای demonstrate attack + verify defense بنویسید.
6. `MultiTenantCSRF` برای per-tenant tokens پیاده کنید.
