# تمرین‌ها — جلسهٔ ۱۴۱

## آسان
1. `LoginTracker` را برای IP-based و user-based tracking جداگانه پیاده کنید.
2. `SessionManager` را برای `refresh_session` (extend TTL) هم اضافه کنید.

## متوسط
3. `PasswordBreachChecker` برای check against known breaches (k-anonymity API) بنویسید.
4. `MFAChallenge` برای TOTP-based MFA flow پیاده کنید.

## سخت
5. `AuthAuditLog` برای track all auth events (login, logout, failed, lockout) بنویسید.
6. `SessionAnomalyDetector` برای detect suspicious session activity اضافه کنید.
