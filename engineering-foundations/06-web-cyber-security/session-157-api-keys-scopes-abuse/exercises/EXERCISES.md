# تمرین‌ها — جلسهٔ ۱۵۷

## آسان
1. `APIKeyManager` را برای `list_keys` (metadata only, no hash) هم اضافه کنید.
2. `ScopeEnforcer` را برای wildcard scopes (`read:*`) هم پشتیبانی کنید.

## متوسط
3. `KeyRotationPolicy` برای auto-rotation بر اساس age (مثلاً ۹۰ روز) بنویسید.
4. `UsageAnalytics` برای report per-key usage statistics (requests/day, top endpoints) اضافه کنید.

## سخت
5. `KeyCompromiseResponse` برای compromised key detection (sudden IP change, unusual hours) بنویسید.
6. `APIGatewayAuth` middleware برای FastAPI/Flask که کلید را validate و scope check کند پیاده کنید.
