# تمرین‌ها — جلسهٔ ۱۴۳

## آسان
1. `analyze_api_endpoint` را برای HTTP method checking هم اضافه کنید (GET shouldn't modify).
2. `api_security_report` را برای markdown output هم پیاده کنید.

## متوسط
3. `APISecurityMiddleware` برای auto-check روی هر request بنویسید.
4. `BusinessFlowProtector` برای rate limit sensitive flows (coupon, signup) اضافه کنید.

## سخت
5. `APIDiscovery` برای scan API endpoints از OpenAPI spec بنویسید.
6. `ThirdPartyValidator` برای validate external API responses بنویسید.
