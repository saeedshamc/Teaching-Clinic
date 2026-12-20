# پروژه: سیستم نوبت‌دهی آفلاین

یک اپ کامل بسازید که:
- Room برای `Appointment` و `Patient`
- لیست نوبت‌ها با Paging 3
- ثبت نوبت جدید (offline)
- WorkManager برای sync
- DataStore برای تنظیمات (نمایش تاریخ شمسی/میلادی)
- Crashlytics برای خطاها

## معیار موفقیت
- `assembleDebug` + `testDebugUnitTest` موفق
- airplane mode: ثبت نوبت کار می‌کند، بعداً sync می‌شود
- README با معماری diagram و ERD
