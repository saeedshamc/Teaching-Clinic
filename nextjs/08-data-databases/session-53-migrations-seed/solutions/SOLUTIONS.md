# پاسخ تمرین‌ها — جلسه ۵۳

## آسان
۱. تغییرات schema را به‌صورت versioned و reversible اعمال می‌کند.
۲. داده‌های نمونه برای dev/test.

## متوسط
۳. `ALTER TABLE` یا Prisma `migrate dev --name add_column`.
۴. `upsert` با `where` unique — اگر هست update، اگر نیست create.

## سخت
۵. Prisma migrate با `migrate resolve` یا manual rollback.
۶. `prisma migrate deploy` در CI pipeline قبل از deploy.
