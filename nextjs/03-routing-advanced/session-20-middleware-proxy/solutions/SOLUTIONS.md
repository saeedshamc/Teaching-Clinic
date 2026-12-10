# پاسخ تمرین‌ها — جلسه ۲۰

## آسان
۱. قبل از هر request به routeها — بعد از DNS، قبل از page render.
۲. محدود می‌کند middleware فقط روی مسیرهای match‌شده اجرا شود.

## متوسط
۳. `if (pathname.startsWith("/admin") && cookie !== "true") redirect("/login")`.
۴. چون روی Edge Runtime اجرا می‌شود — محدود به Web APIs برای performance.

## سخت
۵. redirect = 3xx به URL جدید (آدرس عوض می‌شود)؛ rewrite = محتوای URL دیگر را با همان آدرس نشان می‌دهد (مخفی).
۶. بر اساس cookie/header کاربر را به variant A یا B rewrite کنید؛ variant را در response header یا cookie ذخیره کنید.
