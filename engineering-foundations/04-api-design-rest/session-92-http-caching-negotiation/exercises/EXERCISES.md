# تمرین‌ها — جلسهٔ ۹۲

## آسان
1. `/cached` را دو بار request کنید — بار دوم باید 304 باشد.
2. `/no-cache` را تست کنید — Cache-Control باید no-store باشد.

## متوسط
3. `/negotiated` را با Accept: application/xml تست کنید.
4. `/last-modified` را با If-Modified-Since تست کنید.

## سخت
5. ETag را برای dynamic content (timestamp) تغییر دهید — هر request ETag جدید.
6. `Vary: Accept` header را برای content negotiation اضافه کنید.
