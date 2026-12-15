# جلسه ۷۴ — Timer App Project

## اهداف یادگیری

- یک اپ کامل Timer بسازید.
- `LaunchedEffect` برای timer loop استفاده کنید.
- `rememberSaveable` برای state persistence.
- UI برای timer با buttons و laps.
- Compose state management در عمل.

## پیش‌نیازها

- جلسهٔ ۷۳ کامل شده باشد.
- همهٔ مبانی Compose را بشناسید.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پروژه Timer App

یک اپ Timer با features زیر بسازید:

- Start/Stop timer
- Reset timer
- Lap functionality
- Time display (MM:SS)
- State persistence

---

## بخش ۲ — Implementation

### State Management

```kotlin
var seconds by rememberSaveable { mutableIntStateOf(0) }
var isRunning by rememberSaveable { mutableStateOf(false) }
var laps by remember { mutableStateOf(listOf<Int>()) }
```

### Timer Loop

```kotlin
LaunchedEffect(isRunning) {
    while (isRunning) {
        delay(1000)
        seconds++
    }
}
```

### UI

```kotlin
Column {
    Text("${seconds / 60}:${String.format("%02d", seconds % 60)}")
    Button(onClick = { isRunning = !isRunning }) {
        Text(if (isRunning) "Stop" else "Start")
    }
    Button(onClick = { /* lap */ }) { Text("Lap") }
    Button(onClick = { /* reset */ }) { Text("Reset") }
}
```

---

## بخش ۳ — Features

### Lap

```kotlin
Button(onClick = {
    laps = laps + seconds
    seconds = 0
}) {
    Text("Lap")
}
```

### Reset

```kotlin
Button(onClick = {
    seconds = 0
    laps = emptyList()
    isRunning = false
}) {
    Text("Reset")
}
```

### Time Formatting

```kotlin
fun formatTime(seconds: Int): String {
    val mins = seconds / 60
    val secs = seconds % 60
    return "%02d:%02d".format(mins, secs)
}
```

---

## بخش ۴ — Best Practices

| Practice | Implementation |
|---|---|
| State persistence | `rememberSaveable` |
| Timer loop | `LaunchedEffect` with `delay` |
| UI updates | `mutableStateOf` |
| Time formatting | Custom function |
| Lap tracking | List state |

---

## بخش ۵ — Extensions

### Notifications

```kotlin
// Add notification for timer
```

### Background Timer

```kotlin
// Use foreground service for background timer
```

### Sound/Vibration

```kotlin
// Add sound on lap or completion
```

---

## جمع‌بندی

در این جلسه Timer App را با `LaunchedEffect`، `rememberSaveable` و state management پیاده کردید.

**فاز بعد:** `10-compose-navigation/` — Navigation Compose
