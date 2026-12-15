# راه‌حل تمرین‌های جلسه ۷۴

## آسان

```kotlin
LaunchedEffect(isRunning) {
    while (isRunning) {
        delay(1000)
        seconds++
    }
}
```

## متوسط

```kotlin
fun formatTime(seconds: Int): String {
    val mins = seconds / 60
    val secs = seconds % 60
    return "%02d:%02d".format(mins, secs)
}
```

## سخت

```kotlin
// persist with rememberSaveable
var seconds by rememberSaveable { mutableIntStateOf(0) }
```
