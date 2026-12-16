# راه‌حل تمرین‌های جلسه ۱۱۸

## آسان

```kotlin
class SyncWorker(context: Context, params: WorkerParameters) :
    CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        // Do work here
        return Result.success()
    }
}
```

## متوسط

```kotlin
val workRequest = OneTimeWorkRequestBuilder<SyncWorker>()
    .setConstraints(Constraints.Builder()
        .setRequiredNetworkType(NetworkType.CONNECTED)
        .build())
    .setInputData(Data.Builder().putInt("item_id", 42).build())
    .build()

WorkManager.getInstance(context).enqueue(workRequest)
```

## سخت

```kotlin
workManager.getWorkInfoByIdFlow(workId).collect { workInfo ->
    workInfo?.let { state ->
        // Handle state
    }
}
```
