# تمرین‌های جلسه ۷۲

## آسان
1. یک `logger.child({component:"ui"})` بسازید که context اضافه کند.
2. log rotation را پیاده کنید (فایل روزانه).

## متوسط
3. `beforeSend` در Sentry را طوری تنظیم کنید که IP addresses را حذف کند.
4. یک metric counter اضافه کنید که تعداد errorها را track کند.

## سخت
5. یک log aggregation service بنویسید که لاگ‌ها را به remote endpoint بفرستد.
6. PII detection بنویسید که email/phone numbers را در لاگ‌ها redact کند.
