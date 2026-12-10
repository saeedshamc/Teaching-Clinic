# پاسخ تمرین‌ها — جلسه ۲۲

## آسان
۱. تا وقتی page/layout در حال render است — instant loading state.
۲. چون `reset` event handler است و event handlers فقط در Client Components کار می‌کنند.

## متوسط
۳. `app/admin/error.tsx` — فقط errors داخل admin را می‌گیرد.
۴. `if (!data) notFound();` در Server Component.

## سخت
۵. هر سطح route — global در app/، یا nested در app/dashboard/، app/blog/.
۶. loading.tsx خودکار Suspense می‌سازد؛ Suspense دستی کنترل بیشتر می‌دهد (مثلاً برای component-specific loading).
