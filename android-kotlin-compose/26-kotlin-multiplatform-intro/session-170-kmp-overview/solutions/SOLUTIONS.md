# راه‌حل تمرین‌های جلسهٔ ۱۷۰

## آسان
```kotlin
// commonMain
expect fun currentTimeMillis(): Long
// androidMain
actual fun currentTimeMillis() = System.currentTimeMillis()
// jvmMain
actual fun currentTimeMillis() = System.currentTimeMillis()
```

## متوسط
```kotlin
expect class PlatformContext {
    val name: String
}
// androidMain: actual typealias PlatformContext = android.content.Context
// یا wrapper
```

## سخت
```kotlin
// commonMain
expect fun formatDate(timestamp: Long): String
// androidMain
actual fun formatDate(t: Long) = android.text.format.DateFormat.getDateFormat(...).format(Date(t))
// jvmMain
actual fun formatDate(t: Long) = java.time.Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()).toLocalDate().toString()
```
