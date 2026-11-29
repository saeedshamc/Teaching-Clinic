# تمرین‌های جلسه ۱۰۳ — Cache و Offline

## آسان
1. `CachedApi` را طوری تغییر دهید که چند endpoint مختلف را با key جداگانه کش کند (key = URL کامل).
2. یک دکمهٔ «پاک کردن کش» اضافه کنید که همهٔ keyهای `cache:*` را حذف کند.

## متوسط
3. استراتژی `stale-while-revalidate` را پیاده کنید: کش را فوری برگردانید و همزمان request شبکه بزنید؛ وقتی پاسخ آمد UI را آپدیت کنید.
4. TTL را per-endpoint قابل تنظیم کنید (مثلاً users=5min, settings=1day).

## سخت
5. `CachedApi` را با `Dio` بازنویسی کنید و به‌صورت `Interceptor` روی همهٔ GET requestها اعمال کنید.
6. برای پاسخ‌های بزرگ، کش را با `Isolate`/`compute` parse کنید تا UI فریز نشود.
