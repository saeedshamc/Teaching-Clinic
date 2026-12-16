# راه‌حل تمرین‌های جلسه ۱۲۱

## آسان

```kotlin
val channel = NotificationChannel(CHANNEL_ID, "General", NotificationManager.IMPORTANCE_DEFAULT)
(context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager)
    .createNotificationChannel(channel)
```

## متوسط

```kotlin
val notification = NotificationCompat.Builder(context, CHANNEL_ID)
    .setSmallIcon(android.R.drawable.ic_dialog_info)
    .setContentTitle(title)
    .setContentText(text)
    .setStyle(NotificationCompat.BigTextStyle().bigText(longText))
    .build()
```

## سخت

```kotlin
val notification = NotificationCompat.Builder(context, CHANNEL_ID)
    .setSmallIcon(android.R.drawable.stat_sys_download)
    .setContentTitle("Downloading")
    .setProgress(100, progress, false)
    .addAction(android.R.drawable.ic_menu_close_clear_cancel, "Cancel", cancelIntent)
    .build()
```
