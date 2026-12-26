# تمرین‌ها — جلسهٔ ۱۰۶

## آسان
1. `jwt_sign` را برای RS256 (asymmetric) extend کنید — public/private key.
2. `APIKeyManager` را برای key prefix (ak_live_, ak_test_) تست کنید.

## متوسط
3. `AuthMiddleware` را برای `Authorization: Basic` هم پشتیبانی کنید.
4. `has_permission` را برای ABAC (attribute-based) extend کنید — `patients:read:own_department`.

## سخت
5. Token revocation list (jti blacklist) پیاده کنید.
6. Refresh token rotation پیاده کنید — old refresh invalid after use.
