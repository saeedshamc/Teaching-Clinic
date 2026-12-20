# پروژه: Beta Distribution Pipeline

یک pipeline کامل بسازید که:
- `bundleRelease` یا `assembleRelease` بسازد
- با `firebase-appdistribution` plugin upload کند
- groups و release notes را parameterize کند
- در CI (`.github/workflows/`) روی tag یا manual trigger اجرا شود

## معیار موفقیت
- `./gradlew appDistributionUploadDebug` task موجود باشد
- secrets در repo hardcode نشده باشد
- README شامل Firebase Console setup steps باشد
