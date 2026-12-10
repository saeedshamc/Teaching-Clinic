# پاسخ تمرین‌ها — جلسه ۹۶

## آسان
۱. `NEXT_PUBLIC_` به client bundle می‌رود — secret لو می‌رود.
۲. اعتبارسنجی input سمت سرور قبل از هر منطقی.

## متوسط
۳. `const session = await auth(); if (!session) return {error}` + `schema.safeParse`.
۴. متغیرها را بدون مقدار واقعی لیست کنید.

## سخت
۵. در حافظه Map با timestamp یا Redis-based limiter.
۶. دو کلید هم‌زمان، verify با جدید، سپس قدیمی را revoke کنید.
