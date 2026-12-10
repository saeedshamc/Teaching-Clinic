# پاسخ تمرین‌ها — جلسه ۵۱

## آسان
۱. relation را همزمان fetch می‌کند — `include: { posts: true }`.
۲. فقط فیلدهای مشخص را برمی‌گرداند — `select: { id: true }`.

## متوسط
۳. `tags Tag[]` + `posts Post[]` با join table.
۴. `skip: (page-1)*10, take: 10`.

## سخت
۵. `include: { posts: { include: { comments: true } } }`.
۶. `prisma.$transaction([user.create, post.create, ...])`.
