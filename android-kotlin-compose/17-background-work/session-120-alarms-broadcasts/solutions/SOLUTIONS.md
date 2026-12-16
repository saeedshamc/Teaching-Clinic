# راه‌حل تمرین‌های جلسه ۱۲۰

## آسان

```kotlin
class AlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        // Handle alarm
    }
}
```

```kotlin
val intent = Intent(context, AlarmReceiver::class.java)
val pendingIntent = PendingIntent.getBroadcast(context, 0, intent, PendingIntent.FLAG_IMMUTABLE)
alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, time, pendingIntent)
```

## متوسط

```kotlin
fun sendCustomBroadcast(message: String) {
    val intent = Intent("com.example.CUSTOM_ACTION").apply {
        putExtra("message", message)
        setPackage(context.packageName)
    }
    context.sendBroadcast(intent)
}
```

## سخت

```kotlin
DisposableEffect(Unit) {
    val receiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) { }
    }
    context.registerReceiver(receiver, IntentFilter("com.example.CUSTOM_ACTION"))
    onDispose { context.unregisterReceiver(receiver) }
}
```
