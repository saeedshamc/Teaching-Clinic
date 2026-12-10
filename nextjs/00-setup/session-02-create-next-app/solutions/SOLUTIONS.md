# پاسخ تمرین‌ها — جلسه ۲

## آسان
۱. `npx create-next-app@latest my-app --ts --eslint --app --src-dir --tailwind`
۲. از `src/app/about/page.tsx` — نام پوشه = مسیر.

## متوسط
۳. Strict Mode در dev کامپوننت‌ها را دو بار render می‌کند تا side-effectهای پنهان را پیدا کند.
۴. ساخت `src/app/contact/page.tsx` با یک کامپوننت پیش‌فرض.

## سخت
۵. Turbopack سریع‌تر و Rust-based است؛ Webpack برای سازگاری یا پلاگین‌های خاص لازم می‌شود (`next dev` بدون `--turbopack`).
۶. `.next/` خروجی build و cache است — حجیم و قابل بازتولید، نباید کامیت شود.
