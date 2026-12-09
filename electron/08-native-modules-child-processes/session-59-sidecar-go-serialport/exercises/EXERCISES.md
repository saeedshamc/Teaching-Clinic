# تمرین‌های جلسه ۵۹

## آسان
1. به sidecar-go یک op به نام `fib` اضافه کنید که fibonacci را برگرداند.
2. در `serial.js` یک تابع `write` اضافه کنید که فقط داده می‌فرستد.

## متوسط
3. پروتکل sidecar را به WebSocket روی stdio تغییر دهید (یا طولانی‌مدت: TCP روی localhost).
4. برای sidecar یک restart با exponential backoff اضافه کنید.

## سخت
5. با `go.bug.st/serial` در sidecar یک op `serial-read` واقعی پیاده کنید.
6. benchmark: stats روی ۱۰۰k عدد در Go vs JS خالص — نتیجه را در README بنویسید.
