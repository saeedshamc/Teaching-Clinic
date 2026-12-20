# تمرین‌های جلسهٔ ۱۷۴

## آسان
۱. `bundleRelease` را روی پروژهٔ session-173 اجرا کنید و مسیر خروجی AAB را پیدا کنید.
۲. یک `storeListing` پوشه بسازید و برای هر asset (icon, feature graphic, screenshots) یک README بنویسید که size و content آن را مشخص کند.

## متوسط
۳. `versionCode` را به‌صورت خودکار از git tag یا timestamp بسازید (`versionCode = System.currentTimeMillis().toInt()`).
۴. یک `fastlane` (یا معادل ساده با Gradle Play Publisher) برای upload metadata بنویسید.

## سخت
۵. یک `release-notes.txt` را در source set هر language قرار دهید و در release notes Play استفاده کنید.
۶. یک CI step بنویسید که AAB را بسازد و به‌عنوان artifact آپلود کند.
