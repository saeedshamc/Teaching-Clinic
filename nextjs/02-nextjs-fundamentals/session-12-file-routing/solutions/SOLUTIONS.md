# پاسخ تمرین‌ها — جلسه ۱۲

## آسان
۱. `/products/1`, `/products/abc`, `/products/anything` — یک segment.
۲. `[...slug]` حداقل یک segment لازم دارد؛ `[[...slug]]` صفر یا بیشتر.

## متوسط
۳. `app/(auth)/login/page.tsx` → `/login` (بدون `(auth)` در URL).
۴. چون در Next 15 params به‌صورت async resolve می‌شود تا با caching و streaming سازگار باشد — `await params` کنید.

## سخت
۵. `@modal` slot در کنار `children` — مثلاً یک مودال که روی صفحه باز می‌شود بدون navigate کردن. layout هر دو را به‌عنوان prop می‌گیرد.
۶. وقتی URLهای نامحدود/غیرقابل پیش‌بینی دارید یا SEO مهم است — catch-all صفحه‌های تکراری می‌سازد.
