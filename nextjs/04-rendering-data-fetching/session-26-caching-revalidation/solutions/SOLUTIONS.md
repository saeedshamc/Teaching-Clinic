# پاسخ تمرین‌ها — جلسه ۲۶

## آسان
۱. fetch دیگر پیش‌فرض cache نمی‌شود — باید صریحاً `next.revalidate` یا `force-cache` بگذارید.
۲. revalidate = زمان (ثانیه)؛ tags = نام‌گذاری برای on-demand revalidation.

## متوسط
۳. `import { revalidateTag } from "next/cache"; revalidateTag("posts");` در Server Action.
۴. fetch را هرگز cache نمی‌کند — همیشه fresh.

## سخت
۵. `cache(fn)` از React — در یک request، اگر fn با همان args چند بار صدا زده شود، فقط یک بار اجرا می‌شود.
۶. وقتی route static است (بدون dynamic APIs) و fetchها cached هستند — کل route به‌صورت HTML ذخیره می‌شود.
