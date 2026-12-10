# پاسخ تمرین‌ها — جلسه ۶۰

## آسان
۱. قبل از render، request را intercept می‌کند — auth check.
۲. فقط route های مشخص را middleware می‌کند — performance.

## متوسط
۳. `/dashboard`, `/settings`, `/admin` را protected کنید.
۴. `req.auth.user.role` را چک کنید.

## سخت
۵. matcher را گسترش دهید: `"/api/:path*"`.
۶. `Map` با IP counting در edge runtime.
