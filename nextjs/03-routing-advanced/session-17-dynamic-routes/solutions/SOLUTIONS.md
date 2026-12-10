# پاسخ تمرین‌ها — جلسه ۱۷

## آسان
۱. لیست params برای SSG — Next برای هر کدام HTML static می‌سازد.
۲. `not-found.tsx` را با status 404 رندر می‌کند.

## متوسط
۳. فقط paramsهای generateStaticParams مجازند؛ بقیه 404 می‌شوند.
۴. `app/shop/[category]/[product]/page.tsx`.

## سخت
۵. `export const revalidate = 3600` — صفحه static می‌ماند ولی هر ساعت revalidate می‌شود.
۶. layout فقط params segment خودش را دارد؛ page همهٔ params route را.
