# تمرین‌های جلسهٔ ۱۴۰

## آسان
۱. `Content-Security-Policy` را به middleware اضافه کنید با `default-src 'self'`.
۲. یک endpoint `/health` اضافه کنید که بدون auth کار کند.

## متوسط
۳. CORS را طوری تنظیم کنید که subdomainهای `*.clinic.example.com` را هم بپذیرد.
۴. برای environment `Staging` یک policy متفاوت تعریف کنید.

## سخت
۵. `X-XSS-Protection` را با مقدار درست اضافه کنید و دلیل deprecation آن را در README توضیح دهید.
۶. یک middleware بنویسید که requestهای مشکوک (user-agent خالی، path traversal) را log و block کند.
