# پاسخ تمرین‌ها — جلسه ۱۶

## آسان
۱. stack trace، code frame، لینک به فایل/خط، دکمهٔ copy.
۲. در terminal که `next dev` در آن اجرا می‌شود — نه browser console.

## متوسط
۳. سریع‌تر (Rust-based) — HMR و compile بهینه‌تر.
۴. `.vscode/launch.json` با type node + runtimeArgs `run dev`.

## سخت
۵. فقط Client Components را می‌تواند inspect کند — Server Components روی سرور render می‌شوند و در React tree مرورگر نیستند.
۶. نگاشت خطاهای minified به source اصلی — برای debugging production errors.
