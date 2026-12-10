# پاسخ تمرین‌ها — جلسه ۱۰

## آسان
۱. Server روی سرور render می‌شود (بدون JS ارسالی، دسترسی به DB)؛ Client در مرورگر (state, hooks, events).
۲. چون root layout کل document را wrap می‌کند — تنها جایی که `<html>` مجاز است.

## متوسط
۳. `app/contact/page.tsx` بسازید.
۴. `app/blog/[slug]/page.tsx` یا `app/blog/hello-world/page.tsx`.

## سخت
۵. چون HTML کامل روی سرور ساخته و برای crawler فرستاده می‌شود — نیازی به JS برای دیدن محتوا نیست.
۶. وقتی به state، hooks، event handlers یا browser APIs نیاز دارید.
