# جلسه ۱۲۲ — Serviceها و JobScheduler

## اهداف یادگیری

- Service types را بشناسید — started، bound، foreground.
- Bound service با `Binder` و `ServiceConnection`.
- `IntentService` legacy و چرا deprecated شد.
- `JobScheduler` legacy و جایگزین WorkManager.
- `Messenger` و `AIDL` برای IPC.
- چه زمانی از کدام service استفاده کنیم.

## پیش‌نیازها

- جلسهٔ ۱۲۱ کامل شده باشد.
- Foreground Service را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Service Types

| Type | Lifecycle | کاربرد |
|---|---|---|
| Started | `onStartCommand` | Background work بدون UI |
| Bound | `onBind` | Client-server communication |
| Foreground | `startForeground` | Long-running با notification |

---

## بخش ۲ — Bound Service

```kotlin
class CalculatorService : Service() {
    private val binder = CalculatorBinder()

    inner class CalculatorBinder : Binder() {
        fun getService(): CalculatorService = this@CalculatorService
    }

    fun add(a: Int, b: Int): Int = a + b

    override fun onBind(intent: Intent?): IBinder = binder
}
```

### Bind در Activity

```kotlin
private val connection = object : ServiceConnection {
    override fun onServiceConnected(name: ComponentName?, service: IBinder?) {
        val binder = service as CalculatorService.CalculatorBinder
        calculatorService = binder.getService()
    }
    override fun onServiceDisconnected(name: ComponentName?) { }
}

// Bind
bindService(intent, connection, Context.BIND_AUTO_CREATE)

// Unbind
unbindService(connection)
```

---

## بخش ۳ — IntentService (Legacy)

```kotlin
// Deprecated — use CoroutineWorker or foreground service
class MyIntentService : IntentService("MyIntentService") {
    override fun onHandleIntent(intent: Intent?) {
        // Work here
    }
}
```

**چرا deprecated؟** Android 8+ background execution limits — `IntentService` در background کار نمی‌کند.

---

## بخش ۴ — JobScheduler (Legacy)

```kotlin
// Deprecated — use WorkManager
val jobInfo = JobInfo.Builder(JOB_ID, ComponentName(this, MyJobService::class.java))
    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
    .setPeriodic(15 * 60 * 1000)
    .build()

(jobScheduler as JobScheduler).schedule(jobInfo)
```

**چرا deprecated؟** WorkManager features بیشتر دارد — constraints، chains، observation.

---

## بخش ۵ — Messenger برای IPC

```kotlin
class MyService : Service() {
    private val messenger = Messenger(IncomingHandler())

    override fun onBind(intent: Intent?): IBinder = messenger.binder

    private class IncomingHandler : Handler(Looper.getMainLooper()) {
        override fun handleMessage(msg: Message) {
            // Handle message
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `unbindService` | در `onDestroy` صدا بزنید |
| `IntentService` برای new code | `CoroutineWorker` یا foreground service |
| `JobScheduler` برای new code | `WorkManager` استفاده کنید |
| forget `BIND_AUTO_CREATE` | برای auto-create service |
| `Binder` در separate process | `Messenger` یا `AIDL` |

---

## جمع‌بندی

در این جلسه Service types، bound service، `IntentService` legacy، `JobScheduler` و `Messenger` را یاد گرفتید.

**جلسهٔ بعد:** `17-background-work/session-123-sync-worker-project/` — پروژه Sync Worker
