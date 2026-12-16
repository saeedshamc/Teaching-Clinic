# تمرین‌های جلسه ۱۱۸ — WorkManager مبانی

## آسان

1. **deps**: `work-runtime-ktx` dependency را اضافه کنید.
2. **worker**: یک `CoroutineWorker` با `doWork` بنویسید.

## متوسط

3. **request**: `OneTimeWorkRequest` با constraints بسازید.
4. **enqueue**: work را با `WorkManager.enqueue` اجرا کنید.

## سخت

5. **observe**: `getWorkInfoByIdFlow` برای observe کردن work استفاده کنید.
6. **periodic**: `PeriodicWorkRequest` برای periodic sync اضافه کنید.
