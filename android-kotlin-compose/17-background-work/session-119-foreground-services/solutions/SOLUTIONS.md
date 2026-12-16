# راه‌حل تمرین‌های جلسه ۱۱۹

## آسان

```kotlin
class DownloadService : Service() {
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForeground(NOTIFICATION_ID, createNotification("Downloading..."))
        return START_STICKY
    }
}
```

## متوسط

```kotlin
serviceScope.launch {
    repeat(10) { i ->
        delay(1000)
        updateNotification("Progress: ${i * 10}%")
    }
}
```

## سخت

```xml
<service
    android:name=".DownloadService"
    android:foregroundServiceType="dataSync"
    android:exported="false" />
```
