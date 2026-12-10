# پاسخ تمرین‌ها — جلسه ۶۹

## آسان
۱. code splitting — component را lazy load می‌کند.
۲. ISR — داده را هر N ثانیه revalidate می‌کند.

## متوسط
۳. `revalidateTag("posts")` بعد از mutation.
۴. `npm run analyze` یا `ANALYZE=true next build`.

## سخت
۵. `unstable_cache(fn, keys, {revalidate})` برای caching دستی.
۶. `Cache-Control` headers در next.config یا Vercel dashboard.
