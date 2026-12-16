# تمرین‌های جلسه ۱۲۳ — پروژه Sync Worker

## آسان

1. **worker**: یک `CoroutineWorker` با progress بسازید.
2. **request**: `OneTimeWorkRequest` با constraints بسازید.

## متوسط

3. **observe**: `getWorkInfoByIdFlow` برای observe کردن work استفاده کنید.
4. **output**: `Result.success(outputData)` برای result استفاده کنید.

## سخت

5. **chain**: دو work را با `then` chain کنید.
6. **retry**: retry logic با `runAttemptCount` اضافه کنید.
