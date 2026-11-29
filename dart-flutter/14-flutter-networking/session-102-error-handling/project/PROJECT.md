# پروژه جلسه ۱۰۲ — Resilient API Layer

## صورت پروژه
یک لایهٔ API مقاوم بسازید که:
1. `RetryInterceptor` روی Dio نصب باشد (فقط برای timeout/5xx)
2. `CircuitBreaker` بعد از ۴ خطای متوالی باز شود و بعد از ۳۰ ثانیه half-open شود
3. `friendlyMessage` همهٔ نوع‌های `DioException` را پوشش دهد
4. یک صفحهٔ UI با حالت‌های loading/error/success و دکمهٔ «تلاش مجدد» داشته باشد
5. یک حالت «شبیه‌سازی آفلاین» با switch داشته باشد که endpoint نامعتبر را صدا بزند

## نکات
- `ErrorState` widget جداگانه بسازید
- در half-open فقط یک request probe اجازه یابد
