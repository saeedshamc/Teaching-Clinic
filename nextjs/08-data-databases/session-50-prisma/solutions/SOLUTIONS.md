# پاسخ تمرین‌ها — جلسه ۵۰

## آسان
۱. type-safe، auto-completion، migration خودکار، relation handling.
۲. مدل‌های دیتابیس را تعریف می‌کند و client تولید می‌کند.

## متوسط
۳. `model User { posts Post[] }` و `model Post { author User @relation(...) }`.
۴. `await prisma.task.create({ data: { title: "..." } })`.

## سخت
۵. `prisma/seed.ts` با `prisma.user.createMany`.
۶. `DATABASE_URL` را به Neon/Supabase PostgreSQL تغییر دهید.
