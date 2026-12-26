# تمرین‌ها — جلسهٔ ۱۵۱

## آسان
1. `SessionStore` را برای `extend_session` (sliding expiration) هم اضافه کنید.
2. `CookieManager` را برای `parse_set_cookie` (parse Set-Cookie header) هم پیاده کنید.

## متوسط
3. `TokenBlacklist` برای JWT revocation (Redis-backed) بنویسید.
4. `RefreshTokenFlow` برای access+refresh token pattern پیاده کنید.

## سخت
5. `SessionMigration` برای move sessions بین stores (Redis→DB) بنویسید.
6. `TokenBinding` برای bind tokens به device/IP اضافه کنید.
