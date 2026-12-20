# تمرین‌های جلسهٔ ۱۷۶

## آسان
۱. یک step برای `./gradlew detekt` (اگر پروژه detekt دارد) به workflow اضافه کنید.
۲. `pull_request` trigger را برای branch `develop` هم اضافه کنید.

## متوسط
۳. یک matrix strategy برای `freeDebug` و `paidDebug` اضافه کنید.
۴. یک step برای upload test report (`app/build/reports/tests/`) اضافه کنید.

## سخت
۵. یک `release` job بنویسید که AAB را با `r0adkll/upload-google-play` به Internal track upload کند.
۶. یک `nightly` workflow بنویسید که هر شب `bundleRelease` را با timestamp versionCode بسازد و artifact ذخیره کند.
