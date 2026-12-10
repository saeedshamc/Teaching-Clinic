# پاسخ تمرین‌ها — جلسه ۱۴

## آسان
۱. client-side navigation بدون full reload — سریع‌تر، state حفظ می‌شود، prefetch.
۲. navigate به مسیر جدید (push به history).

## متوسط
۳. `onSubmit={async e => { e.preventDefault(); await submit(); router.push("/success"); }}`
۴. چون در Client Component رندر می‌شود و Next برای CSR bailout به Suspense نیاز دارد.

## سخت
۵. `push` به route جدید می‌رود؛ `refresh` همان route را re-fetch می‌کند (server components دوباره render).
۶. middleware قبل از هر navigation اجرا می‌شود — auth check، redirects، headers.
