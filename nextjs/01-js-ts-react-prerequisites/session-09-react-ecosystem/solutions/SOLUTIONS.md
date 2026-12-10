# پاسخ تمرین‌ها — جلسه ۹

## آسان
۱. dependencies در runtime لازم‌اند؛ devDependencies فقط برای توسعه/بیلد.
۲. اجرای یک پکیج بدون نصب دائمی — `npx create-next-app`.

## متوسط
۳. تا نسخه‌های دقیق ثابت بمانند و build تکرارپذیر باشد.
۴. `react-hook-form`, `zustand`, `@tanstack/react-query`

## سخت
۵. pnpm: سریع‌تر، disk-efficient (hard links)، strict dependency isolation. npm: ubiquitous، ساده. pnpm برای پروژه‌های بزرگ بهتر است.
۶. حذف کدهای unused از bundle — import دقیق (`import { x }`) کمک می‌کند؛ bundle کوچک‌تر = لود سریع‌تر.
