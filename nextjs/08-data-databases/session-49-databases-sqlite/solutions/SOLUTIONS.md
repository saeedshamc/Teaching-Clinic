# پاسخ تمرین‌ها — جلسه ۴۹

## آسان
۱. بدون سرور، فایل محلی، ساده برای پروژه‌های کوچک.
۲. query را آماده می‌کند — جلوگیری از SQL injection.

## متوسط
۳. `db.prepare("INSERT INTO tasks (title) VALUES (?)").run(title)`.
۴. `db.transaction(() => { ... })()`.

## سخت
۵. SQLite filesystem محدودیت دارد؛ PostgreSQL برای serverless بهتر است.
۶. چند connection به DB — برای PostgreSQL با pg pool.
