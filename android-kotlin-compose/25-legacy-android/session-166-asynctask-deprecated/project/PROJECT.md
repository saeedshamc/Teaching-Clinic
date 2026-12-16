# پروژه: Migrate کردن AsyncTask

یک پروژهٔ کوچک که:
- یک `AsyncTask` قدیمی (در کامنت یا فایل جدا) شبیه‌سازی کند
- همان منطق را با `lifecycleScope` پیاده کند
- cancellation را در `onDestroy` تست کند
- در README جدول migrate کامل را داشته باشد

## معیار موفقیت
- `assembleDebug` موفق
- بدون `AsyncTask` در کد production (فقط در کامنت برای مقایسه)
- تست کنید که rotate کردن صفحه crash نکند
