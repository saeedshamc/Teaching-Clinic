# تمرین‌ها — جلسهٔ ۱۵۳

## آسان
1. `JWTManager` را برای `get_token_version` (per-user version) هم اضافه کنید.
2. `TokenBlacklist` را برای `bulk_revoke` (revoke by pattern) هم پیاده کنید.

## متوسط
3. `RefreshTokenReuseDetector` برای detect stolen refresh tokens بنویسید.
4. `TokenIntrospection` برای OAuth-style token info endpoint اضافه کنید.

## سخت
5. `DistributedRevocation` برای multi-instance revocation sync بنویسید.
6. `TokenAnomalyDetector` برای detect suspicious token usage patterns اضافه کنید.
