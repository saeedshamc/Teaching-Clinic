# جلسه ۱۲۰ — Alarm و BroadcastReceiver

## اهداف یادگیری

- `AlarmManager` برای scheduling alarms.
- `BroadcastReceiver` برای receiving broadcasts.
- `PendingIntent` برای deferred execution.
- Manifest-declared در برابر runtime-registered receivers.
- Custom broadcasts با `sendBroadcast`.
- `setExactAndAllowWhileIdle` برای exact alarms.

## پیش‌نیازها

- جلسهٔ ۱۱۹ کامل شده باشد.
- Intents و Manifest را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — AlarmManager

```kotlin
val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

val intent = Intent(context, AlarmReceiver::class.java)
val pendingIntent = PendingIntent.getBroadcast(
    context, 0, intent,
    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
)

val calendar = Calendar.getInstance().apply {
    set(Calendar.HOUR_OF_DAY, 8)
    set(Calendar.MINUTE, 0)
    set(Calendar.SECOND, 0)
}

alarmManager.setExactAndAllowWhileIdle(
    AlarmManager.RTC_WAKEUP,
    calendar.timeInMillis,
    pendingIntent
)
```

### Alarm Types

| Type | توضیح |
|---|---|
| `RTC_WAKEUP` | Real-time clock, wake device |
| `ELAPSED_REALTIME_WAKEUP` | Elapsed time, wake device |
| `RTC` | Real-time clock, no wake |
| `ELAPSED_REALTIME` | Elapsed time, no wake |

---

## بخش ۲ — BroadcastReceiver

### Manifest-Declared

```xml
<receiver android:name=".AlarmReceiver" android:exported="true">
    <intent-filter>
        <action android:name="com.example.ALARM_ACTION" />
    </intent-filter>
</receiver>
```

```kotlin
class AlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        // Handle broadcast
    }
}
```

### Runtime-Registered

```kotlin
DisposableEffect(Unit) {
    val receiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) {
            // Handle broadcast
        }
    }
    val filter = IntentFilter("com.example.CUSTOM_ACTION")
    context.registerReceiver(receiver, filter)
    onDispose { context.unregisterReceiver(receiver) }
}
```

---

## بخش ۳ — Custom Broadcast

```kotlin
fun sendCustomBroadcast(message: String) {
    val intent = Intent("com.example.template.CUSTOM_ACTION").apply {
        putExtra("message", message)
        setPackage(context.packageName) // Restrict to own app
    }
    context.sendBroadcast(intent)
}
```

---

## بخش ۴ — PendingIntent

```kotlin
val pendingIntent = PendingIntent.getBroadcast(
    context,
    requestCode,
    intent,
    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
)
```

| Flag | توضیح |
|---|---|
| `FLAG_IMMUTABLE` | PendingIntent cannot be modified (required Android 12+) |
| `FLAG_MUTABLE` | PendingIntent can be modified |
| `FLAG_UPDATE_CURRENT` | Update existing PendingIntent |
| `FLAG_CANCEL_CURRENT` | Cancel existing and create new |

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `PendingIntent.FLAG_IMMUTABLE` | Android 12+ requires it |
| `setExact` بدون permission | `SCHEDULE_EXACT_ALARM` permission |
| forget `setPackage` | برای security |
| `registerReceiver` بدون `unregisterReceiver` | در `onDispose` |
| `AlarmManager` در main thread | `setExactAndAllowWhileIdle` OK |

---

## جمع‌بندی

در این جلسه `AlarmManager`، `BroadcastReceiver`، `PendingIntent` و custom broadcasts را یاد گرفتید.

**جلسهٔ بعد:** `17-background-work/session-121-notifications/` — Notification
