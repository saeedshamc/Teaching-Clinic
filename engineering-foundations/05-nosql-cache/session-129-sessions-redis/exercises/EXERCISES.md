# تمرین‌ها — جلسهٔ ۱۲۹

## آسان
1. `SessionStore` را برای `list_user_sessions` (all sessions for user) هم اضافه کنید.
2. `SessionStore` را برای `is_valid` (quick check without data fetch) هم پیاده کنید.

## متوسط
3. `AbsoluteTimeout` اضافه کنید — max session age regardless of activity.
4. `SessionEncryptor` اضافه کنید — encrypt sensitive fields before storing.

## سخت
5. `SessionMigration` پیاده کنید — move session from Redis to DB on Redis failure.
6. `ConcurrentSessionLimit` اضافه کنید — max N sessions per user.
