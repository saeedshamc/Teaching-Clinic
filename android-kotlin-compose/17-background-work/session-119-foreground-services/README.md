# جلسه ۱۱۹ — Foreground Service

## اهداف یادگیری

- `Service` و `startForegroundService` را بشناسید.
- `NotificationChannel` و notification برای foreground service.
- `foregroundServiceType` برای Android 14+.
- `CoroutineScope` در Service.
- `START_STICKY` در برابر `START_NOT_STICKY`.
- Bound service با `onBind`.

## پیش‌نیازها

- جلسهٔ ۱۱۸ کامل شده باشد.
- Permissions و Manifest را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Manifest

```xml
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE_DATA_SYNC" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

<service
    android:name=".DownloadService"
    android:foregroundServiceType="dataSync"
    android:exported="false" />
```

---

## بخش ۲ — Notification Channel

```kotlin
private fun createNotificationChannel() {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        val channel = NotificationChannel(
            CHANNEL_ID,
            "Download Service",
            NotificationManager.IMPORTANCE_LOW
        )
        val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        manager.createNotificationChannel(channel)
    }
}
```

---

## بخش ۳ — Foreground Service

```kotlin
class DownloadService : Service() {
    private val serviceScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val notification = createNotification("Downloading...")
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
        } else {
            startForeground(NOTIFICATION_ID, notification)
        }

        serviceScope.launch {
            // Do work
            delay(5000)
            stopForeground(STOP_FOREGROUND_REMOVE)
            stopSelf()
        }

        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onDestroy() {
        super.onDestroy()
        serviceScope.cancel()
    }
}
```

---

## بخش ۴ — Start Service

```kotlin
val intent = Intent(context, DownloadService::class.java)
    .setAction(DownloadService.ACTION_START)

if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
    context.startForegroundService(intent)
} else {
    context.startService(intent)
}
```

---

## بخش ۵ — Foreground Service Types

| Type | Permission | کاربرد |
|---|---|---|
| `dataSync` | `FOREGROUND_SERVICE_DATA_SYNC` | Sync data |
| `mediaPlayback` | `FOREGROUND_SERVICE_MEDIA_PLAYBACK` | Media playback |
| `location` | `FOREGROUND_SERVICE_LOCATION` | Location tracking |
| `connectedDevice` | `FOREGROUND_SERVICE_CONNECTED_DEVICE` | Bluetooth |
| `health` | `FOREGROUND_SERVICE_HEALTH` | Health data |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `FOREGROUND_SERVICE` permission | در Manifest اضافه کنید |
| forget `foregroundServiceType` | برای Android 14+ لازم است |
| forget notification | `startForeground` بدون notification crash |
| `START_STICKY` برای one-time work | `START_NOT_STICKY` برای one-time |
| forget `serviceScope.cancel()` | در `onDestroy` |

---

## جمع‌بندی

در این جلسه Foreground Service، notification channel، `foregroundServiceType` و `CoroutineScope` را یاد گرفتید.

**جلسهٔ بعد:** `17-background-work/session-120-alarms-broadcasts/` — Alarm و BroadcastReceiver
