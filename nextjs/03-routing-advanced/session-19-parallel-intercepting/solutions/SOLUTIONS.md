# پاسخ تمرین‌ها — جلسه ۱۹

## آسان
۱. هیچ — فقط نام slot در layout است.
۲. وقتی آن slot در URL match نشود — fallback برای initial load یا hard navigation.

## متوسط
۳. وقتی از `/feed` به `/photo/123` می‌روید، این فایل modal-style رندر می‌شود به‌جای full page.
۴. وقتی state بین slotها باید sync شود یا SEO مهم است — parallel slots مستقل render می‌شوند.

## سخت
۵. `app/feed/(.)photo/[id]/page.tsx` یک modal component برمی‌گرداند؛ `app/photo/[id]/page.tsx` full page؛ layout modal را در کنار children رندر می‌کند.
۶. `page` محتوای slot برای route است؛ `default` fallback وقتی match نشود.
