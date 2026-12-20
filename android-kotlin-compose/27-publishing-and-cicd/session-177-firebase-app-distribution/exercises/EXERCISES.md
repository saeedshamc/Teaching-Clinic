# تمرین‌های جلسهٔ ۱۷۷

## آسان
۱. یک group به نام `qa-team` در Firebase Console بسازید و دو tester اضافه کنید.
۲. `firebase-appdistribution` plugin را در root `build.gradle.kts` اضافه کنید و یک task `appDistributionUploadDebug` را لیست کنید (`./gradlew tasks`).

## متوسط
۳. یک `distributeDebug` task بسازید که APK debug را با release notes خودکار (از git log) upload کند.
۴. یک `.github/workflows/distribute.yml` بنویسید که فقط روی tag `v*` اجرا شود.

## سخت
۵. Firebase App Tester را روی یک دستگاه واقعی نصب و تست کنید — چرخهٔ کامل install → crash → Crashlytics را مستند کنید.
۶. یک `fastlane` lane برای upload به App Distribution + release notes از CHANGELOG بنویسید.
