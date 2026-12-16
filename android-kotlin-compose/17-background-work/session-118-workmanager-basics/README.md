# جلسه ۱۱۸ — WorkManager مبانی

## اهداف یادگیری

- WorkManager را راه‌اندازی کنید — `work-runtime-ktx` dependency.
- `CoroutineWorker` برای suspend work.
- `OneTimeWorkRequest` و `PeriodicWorkRequest`.
- `Constraints` برای network، battery، storage.
- `WorkManager.enqueue` و `enqueueUniqueWork`.
- Observe work status با `getWorkInfoByIdFlow`.

## پیش‌نیازها

- جلسهٔ ۱۱۷ کامل شده باشد.
- Coroutines را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
workmanager = "2.9.1"
workmanager = { group = "androidx.work", name = "work-runtime-ktx", version.ref = "workmanager" }
```

```kotlin
dependencies {
    implementation(libs.workmanager)
}
```

---

## بخش ۲ — CoroutineWorker

```kotlin
class SyncWorker(
    context: Context,
    params: WorkerParameters
) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val itemId = inputData.getInt("item_id", -1)

        return try {
            // Do work
            delay(1000)
            val output = Data.Builder()
                .putString("result", "Synced $itemId")
                .build()
            Result.success(output)
        } catch (e: Exception) {
            Result.retry()
        }
    }
}
```

| Result | معنی |
|---|---|
| `Result.success()` | Work موفق — تمام |
| `Result.retry()` | Work ناموفق — retry |
| `Result.failure()` | Work ناموفق — تمام |

---

## بخش ۳ — Work Requests

### One-Time

```kotlin
val workRequest = OneTimeWorkRequestBuilder<SyncWorker>()
    .setInputData(Data.Builder().putInt("item_id", 42).build())
    .build()

workManager.enqueue(workRequest)
```

### Periodic

```kotlin
val workRequest = PeriodicWorkRequestBuilder<SyncWorker>(15, TimeUnit.MINUTES)
    .build()

workManager.enqueueUniquePeriodicWork(
    "periodic_sync",
    ExistingPeriodicWorkPolicy.UPDATE,
    workRequest
)
```

---

## بخش ۴ — Constraints

```kotlin
val constraints = Constraints.Builder()
    .setRequiredNetworkType(NetworkType.CONNECTED)
    .setRequiresBatteryNotLow(true)
    .setRequiresStorageNotLow(true)
    .setRequiresCharging(false)
    .build()
```

| Constraint | توضیح |
|---|---|
| `NetworkType.CONNECTED` | Internet موجود |
| `setRequiresBatteryNotLow` | Battery کافی |
| `setRequiresCharging` | در حال شارژ |
| `setRequiresDeviceIdle` | Device idle |

---

## بخش ۵ — Observe Work Status

```kotlin
workManager.getWorkInfoByIdFlow(workId).collect { workInfo ->
    workInfo?.let {
        when (it.state) {
            WorkInfo.State.ENQUEUED -> "Queued"
            WorkInfo.State.RUNNING -> "Running"
            WorkInfo.State.SUCCEEDED -> "Success"
            WorkInfo.State.FAILED -> "Failed"
            WorkInfo.State.CANCELLED -> "Cancelled"
            WorkInfo.State.BLOCKED -> "Blocked"
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `CoroutineWorker` | برای suspend work |
| `Result.retry()` برای fatal errors | `Result.failure()` برای non-retryable |
| forget constraints | برای network/battery |
| `PeriodicWorkRequest` < 15 min | minimum 15 minutes |
| forget `cachedIn` | برای Flow در ViewModel |

---

## جمع‌بندی

در این جلسه WorkManager، `CoroutineWorker`، work requests، constraints و observation را یاد گرفتید.

**جلسهٔ بعد:** `17-background-work/session-119-foreground-services/` — Foreground Service
