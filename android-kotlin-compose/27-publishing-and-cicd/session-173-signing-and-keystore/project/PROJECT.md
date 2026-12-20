# پروژه: Release Pipeline آماده

یک اپ ساده را برای انتشار آماده کنید:
- `signingConfigs` کامل با `local.properties`
- `proguard-rules.pro` با keep rules لازم
- `verifyReleaseSigning` task
- `versionCode`/`versionName` از یک منبع واحد (مثلاً `gradle.properties` یا env)
- README با دستورالعمل step-by-step انتشار

## معیار موفقیت
- `assembleDebug` و `lint` موفق
- `bundleRelease` بدون keystore واقعی fail نشود (یا با fallback debug)
- هیچ secret در git commit نشده باشد
