# پاسخ تمرین‌ها — جلسه ۳۱

## آسان
۱. تابع را به Server Action تبدیل می‌کند — روی سرور اجرا می‌شود.
۲. از Client Component از طریق import و `<form action={fn}>` یا direct call.

## متوسط
۳. `isPending` state برای loading — `startTransition` برای non-blocking updates.
۴. Action = UI mutation بدون HTTP؛ Route Handler = REST API برای external clients.

## سخت
۵. فرم بدون JS هم کار می‌کند — Next آن را به POST request تبدیل می‌کند و action روی سرور اجرا می‌شود.
۶. چون action از browser POST می‌شود — باید origin check شود (فاز ۹ امنیت).
