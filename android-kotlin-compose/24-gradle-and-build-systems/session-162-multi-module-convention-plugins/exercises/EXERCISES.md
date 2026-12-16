# تمرین‌های جلسهٔ ۱۶۲

## آسان
۱. یک ماژول `:core:ui` اضافه کنید که یک composable مشترک (مثلاً `AppButton`) داشته باشد و `:feature:home` از آن استفاده کند.
۲. یک convention plugin سوم برای ماژول‌های JVM خالص (بدون Compose) بسازید.

## متوسط
۳. `compileOnlyApi`/`api` را بررسی کنید: یک کلاس utility در `core:common` بسازید که باید type signature آن برای `feature:home` قابل‌مشاهده باشد و تفاوت `api`/`implementation` را تست کنید.
۴. یک task سفارشی Gradle در convention plugin تعریف کنید که نسخهٔ همهٔ ماژول‌ها را چاپ کند.

## سخت
۵. ماژول `:feature:settings` را اضافه کنید و navigation بین `home` و `settings` را در `:app` پیاده کنید — وابستگی‌ها را طوری بچینید که `feature`ها به هم وابسته نباشند.
۶. به‌جای buildSrc، یک included build جداگانه (`includeBuild("build-logic")`) با convention pluginها بسازید و تفاوت را توضیح دهید.
