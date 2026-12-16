# پروژه: سیستم Build کامل برای اپ واقعی

یک اپ چهارماژولی (`app`, `core:common`, `core:data`, `feature:booking`) با این مشخصات بسازید:

- convention pluginها در `buildSrc`
- version catalog کامل
- دو flavor: `free`/`paid`
- Room با KSP در `core:data`
- signing config از `local.properties`
- `verifyRelease` task

## معیار موفقیت
- `./gradlew :app:assembleFreeDebug` و `./gradlew :app:bundlePaidRelease` (بدون signing واقعی — debug keystore قابل قبول است ولی config باید درست باشد)
- README پروژه دستورات build همهٔ variantها را لیست کند
