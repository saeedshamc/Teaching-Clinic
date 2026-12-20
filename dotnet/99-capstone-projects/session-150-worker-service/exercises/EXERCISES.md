# تمرین‌های Capstone — Worker Service

## آسان
۱. `NotificationChannel` را طوری تغییر دهید که به‌جای Console، به فایل log بنویسد.
۲. `PeriodicTimer` اضافه کنید که هر ۵ دقیقه یک job demo بسازد.

## متوسط
۳. یک `RetryPolicy` با Polly اضافه کنید (۳ retry با exponential backoff).
۴. Health check endpoint اضافه کنید (`/health` روی port جداگانه).

## سخت
۵. Queue را persistent کنید — jobها در SQLite ذخیره شوند و بعد از restart ادامه یابند.
۶. Worker را به session-149 API وصل کنید تا POST /api/notifications job بسازد.
۷. Multi-instance support با distributed lock (مثلاً از database).
