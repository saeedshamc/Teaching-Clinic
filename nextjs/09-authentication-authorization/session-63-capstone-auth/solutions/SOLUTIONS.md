# پاسخ تمرین‌ها — جلسه ۶۳

## آسان
۱. Auth.js + JWT + RBAC + middleware + Server Actions.
۲. middleware لایه اول است؛ Server Action باید مستقل چک کند (defense in depth).

## متوسط
۳. `prisma.post` را در actions جایگزین کنید.
۴. `permissions[role].includes(action)`.

## سخت
۵. jwt callback با DB lookup برای role تازه.
۶. count failed attempts در DB یا Redis.
