# پروژه جلسه ۱۱۲ — Firebase Setup Verification

## صورت پروژه
یک اپ Flutter بسازید که:
1. `firebase_core` را نصب کنید
2. `flutterfire configure` را اجرا کنید (یا دستی تنظیم کنید)
3. `Firebase.initializeApp` را در main صدا بزنید
4. در UI، `Firebase.app().options.projectId` و `appId` را نمایش دهید
5. دکمه‌ای برای «تست اتصال» که `Firebase.app()` را برگرداند

## نکات
- اگر Firebase config ندارید، می‌توانید `Firebase.initializeApp()` بدون options را روی موبایل امتحان کنید (با google-services.json)
- برای تست بدون Firebase واقعی، می‌توانید `Firebase.app()` را mock کنید
