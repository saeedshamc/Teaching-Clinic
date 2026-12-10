# پاسخ تمرین‌ها — جلسه ۲۱

## آسان
۱. 307 (temporary) — `permanentRedirect` می‌دهد 308.
۲. redirect آدرس را عوض می‌کند (3xx)؛ rewrite محتوای URL دیگر را با همان آدرس نشان می‌دهد.

## متوسط
۳. `{ source: "/old-contact", destination: "/contact", permanent: true }` در `redirects()`.
۴. `{ source: "/api-proxy/:path*", destination: "https://api.example.com/:path*" }` در `rewrites()`.

## سخت
۵. وقتی URL ممکن است دوباره تغییر کند یا permanent بودن را نمی‌خواهید — browser cache می‌کند.
۶. middleware یا rewrites با cookie check → variant A یا B؛ محتوای متفاوت با همان URL.
