# تمرین‌های جلسه ۱۱۶ — Remote Config و Crashlytics

## آسان
1. یک `RemoteConfigValue` از نوع `double` تعریف کنید و در UI نمایش دهید.
2. `setCustomKey` را برای ذخیرهٔ user_id در Crashlytics پیاده کنید.

## متوسط
3. `onConfigUpdated` را برای real-time update پیاده کنید — وقتی مقدار تغییر کرد UI به‌روز شود.
4. `fetchTimeout` و `minimumFetchInterval` را طوری تنظیم کنید که در development هر بار fetch شود.

## سخت
5. یک feature flag سیستم بسازید که کل یک صفحه را مخفی/نمایش دهد.
6. `recordError` را برای non-fatal errors (مثل failed API call) استفاده کنید.
7. یک A/B test ساده با دو مقدار مختلف `welcome_message` و Analytics comparison راه‌اندازی کنید.
