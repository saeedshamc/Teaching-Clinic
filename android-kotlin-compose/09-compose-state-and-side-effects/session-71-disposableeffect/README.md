# جلسه ۷۱ — DisposableEffect

## اهداف یادگیری

- `DisposableEffect` را بشناسید — setup و cleanup در composition.
- `onDispose` را درک کنید.
- `DisposableEffect` با key برای restart استفاده کنید.
- Resource management در Compose را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۷۰ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — DisposableEffect چیست؟

`DisposableEffect` برای setup و cleanup resources است — وقتی composable composition را ترک می‌کند یا key تغییر می‌کند، cleanup اجرا می‌شود:

```kotlin
@Composable
fun MyScreen() {
    DisposableEffect(Unit) {
        // setup — وقتی composable وارد composition می‌شود
        val connection = createConnection()
        connection.open()

        // cleanup — وقتی composable composition را ترک می‌کند
        onDispose {
            connection.close()
        }
    }
}
```

---

## بخش ۲ — DisposableEffect با Key

```kotlin
var userId by remember { mutableStateOf(1) }

DisposableEffect(userId) {
    // وقتی userId تغییر کند، قبلی dispose و جدید setup می‌شود
    val db = openDatabase(userId)

    onDispose {
        db.close()
    }
}
```

---

## بخش ۳ — Common Use Cases

### Sensor Listener

```kotlin
DisposableEffect(Unit) {
    val listener = object : SensorEventListener { /* ... */ }
    sensorManager.registerListener(listener, sensor, rate)

    onDispose {
        sensorManager.unregisterListener(listener)
    }
}
```

### Broadcast Receiver

```kotlin
DisposableEffect(Unit) {
    val receiver = object : BroadcastReceiver() { /* ... */ }
    context.registerReceiver(receiver, filter)

    onDispose {
        context.unregisterReceiver(receiver)
    }
}
```

### Media Player

```kotlin
DisposableEffect(mediaUri) {
    val player = MediaPlayer().apply {
        setDataSource(context, mediaUri)
        prepare()
        start()
    }

    onDispose {
        player.release()
    }
}
```

---

## بخش ۴ — DisposableEffect vs LaunchedEffect

| Feature | LaunchedEffect | DisposableEffect |
|---|---|---|
| Purpose | Coroutine execution | Resource setup/cleanup |
| Cleanup | Automatic cancel | `onDispose` block |
| Use case | API calls, animations | Listeners, connections |
| Key | Yes | Yes |

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `onDispose` | همیشه cleanup کنید |
| heavy setup در `DisposableEffect` | setup سریع، cleanup در `onDispose` |
| `DisposableEffect` بدون key برای dynamic | key برای restart |
| resource leak | همیشه `onDispose` برای release |
| blocking در setup | setup باید سریع باشد |

---

## جمع‌بندی

در این جلسه `DisposableEffect`، `onDispose`، resource management و use cases را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-72-producestate-coroutine-scope/` — produceState و rememberCoroutineScope
