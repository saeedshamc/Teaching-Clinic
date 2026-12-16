# راه‌حل تمرین‌های جلسه ۱۲۳

این پروژه ترکیب WorkManager، constraints، progress و observation است. راه‌حل کامل در `src/MainActivity.kt` موجود است.

## نکات کلیدی

- `SyncWorker` با `setProgress` و `Result.success(outputData)`
- `OneTimeWorkRequest` با `NetworkType.CONNECTED`
- `getWorkInfoByIdFlow` برای observe کردن work
- `SyncViewModel` با `StateFlow` برای UI
