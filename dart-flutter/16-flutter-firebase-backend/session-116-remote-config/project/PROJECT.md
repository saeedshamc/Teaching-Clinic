# پروژه جلسه ۱۱۶ — Config Dashboard

## صورت پروژه
یک اپ بسازید که:
1. Remote Config را با حداقل ۳ کلید (string, bool, int) بخواند
2. هر کلید را در یک Card جداگانه نمایش دهد
3. دکمهٔ refresh برای `fetchAndActivate`
4. دکمهٔ crash test برای Crashlytics
5. `logEvent` برای هر تعامل کاربر

## نکات
- `setDefaults` را قبل از fetch تنظیم کنید
- `minimumFetchInterval` را در dev صفر بگذارید
- Crashlytics را در `main` فعال کنید
