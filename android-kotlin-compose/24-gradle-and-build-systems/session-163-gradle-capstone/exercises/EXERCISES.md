# تمرین‌های جلسهٔ ۱۶۳

## آسان
۱. یک ماژول `core:ui` با convention plugin اضافه کنید که تم Material3 مشترک داشته باشد.
۲. `versionName` را از یک فایل `version.properties` یا env variable بخوانید به‌جای hardcode.

## متوسط
۳. یک task `verifyRelease` بسازید که قبل از release چک کند `local.properties` کلیدهای لازم را دارد و در غیر این صورت build را fail کند.
۴. دو flavor dimension بسازید (`tier` و `store`: googlePlay/appGallery) — روی وابستگی‌های متفاوت هر store تمرکز کنید.

## سخت
۵. پروژه را به `build-logic` included build مهاجرت دهید (به‌جای buildSrc) و تفاوت performance و isolation راbenchmark کنید.
۶. یک CI workflow (`.github/workflows/android.yml`) بنویسید که `assembleFreeDebug` + `testDebugUnitTest` + `lint` را روی push اجرا کند.
