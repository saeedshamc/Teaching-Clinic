# جلسه ۱۲۱ — Notification

## اهداف یادگیری

- `NotificationCompat` برای notifications.
- `NotificationChannel` برای Android 8+.
- `POST_NOTIFICATIONS` permission برای Android 13+.
- `BigTextStyle`، `BigPictureStyle`، progress notifications.
- `addAction` برای notification buttons.
- `NotificationManagerCompat.notify` و `cancel`.

## پیش‌نیازها

- جلسهٔ ۱۲۰ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Permission

```xml
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
```

```kotlin
if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
    if (ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
        != PackageManager.PERMISSION_GRANTED
    ) {
        requestPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
    }
}
```

---

## بخش ۲ — Notification Channel

```kotlin
val channel = NotificationChannel(
    CHANNEL_ID,
    "General",
    NotificationManager.IMPORTANCE_DEFAULT
).apply {
    description = "General notifications"
}
(context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager)
    .createNotificationChannel(channel)
```

| Importance | توضیح |
|---|---|
| `IMPORTANCE_HIGH` | Sound + heads-up |
| `IMPORTANCE_DEFAULT` | Sound |
| `IMPORTANCE_LOW` | No sound |
| `IMPORTANCE_MIN` | No sound, no status bar |

---

## بخش ۳ — Simple Notification

```kotlin
val notification = NotificationCompat.Builder(context, CHANNEL_ID)
    .setSmallIcon(android.R.drawable.ic_dialog_info)
    .setContentTitle(title)
    .setContentText(text)
    .setPriority(NotificationCompat.PRIORITY_DEFAULT)
    .setAutoCancel(true)
    .build()

NotificationManagerCompat.from(context).notify(NOTIFICATION_ID, notification)
```

---

## بخش ۴ — BigTextStyle

```kotlin
val notification = NotificationCompat.Builder(context, CHANNEL_ID)
    .setSmallIcon(android.R.drawable.ic_dialog_alert)
    .setContentTitle(title)
    .setStyle(NotificationCompat.BigTextStyle().bigText(longText))
    .build()
```

---

## بخش ۵ — Actions و Progress

```kotlin
// Action
val pendingIntent = PendingIntent.getActivity(context, 0, intent, PendingIntent.FLAG_IMMUTABLE)
.addAction(android.R.drawable.ic_menu_view, "View", pendingIntent)

// Progress
.setProgress(100, progress, false)
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `POST_NOTIFICATIONS` | Android 13+ requires it |
| forget `NotificationChannel` | Android 8+ requires it |
| `setSmallIcon` با app icon | باید monochrome icon باشد |
| forget `setAutoCancel` | برای dismiss on tap |
| `notify` بدون permission | permission را check کنید |

---

## جمع‌بندی

در این جلسه `NotificationCompat`، channels، permission، styles و actions را یاد گرفتید.

**جلسهٔ بعد:** `17-background-work/session-122-services-job-scheduler/` — Serviceها و JobScheduler
