# پاسخ تمرین‌ها — جلسه ۹۰

## آسان
۱. روش قدیمی Next.js — `pages/` directory برای routes.
۲. `pages/` = client components، `app/` = server components.

## متوسط
۳. `pages/posts/[id].tsx` با `router.query.id`.
۴. `_app.tsx` = global wrapper برای همه pages.

## سخت
۵. `pages/` → `app/` + `getServerSideProps` → async components.
۶. `middleware.ts` در root — برای هر دو router کار می‌کند.
