# جلسه ۸۵ — Infinite Transitions

## اهداف یادگیری

- `rememberInfiniteTransition` را بشناسید.
- `animateFloat`، `animateColor`، `animateDp` را برای infinite animations استفاده کنید.
- `infiniteRepeatable` و `RepeatMode` را درک کنید.
- Loading animations و pulsing effects بسازید.

## پیش‌نیازها

- جلسهٔ ۸۴ کامل شده باشد.
- `animate*AsState` را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — rememberInfiniteTransition

`rememberInfiniteTransition` برای animations که بی‌نهایت تکرار می‌شوند:

```kotlin
val infiniteTransition = rememberInfiniteTransition(label = "infinite")

val size by infiniteTransition.animateFloat(
    initialValue = 50f,
    targetValue = 100f,
    animationSpec = infiniteRepeatable(
        animation = tween(1000, easing = FastOutSlowInEasing),
        repeatMode = RepeatMode.Reverse
    ),
    label = "size"
)
```

### Available Animations

| Function | Type |
|---|---|
| `animateFloat` | Float |
| `animateColor` | Color |
| `animateDp` | Dp |
| `animateOffset` | IntOffset |
| `animateRect` | Rect |
| `animateSize` | Size |

---

## بخش ۲ — RepeatMode

| Mode | رفتار |
|---|---|
| `RepeatMode.Restart` | از ابتدا شروع می‌کند |
| `RepeatMode.Reverse` | به عقب برمی‌گردد |

### مثال

```kotlin
// Pulsing — بزرگ و کوچک شدن
infiniteRepeatable(
    animation = tween(1000),
    repeatMode = RepeatMode.Reverse  // 50 → 100 → 50 → 100...
)

// Rotating — چرخش کامل
infiniteRepeatable(
    animation = tween(2000),
    repeatMode = RepeatMode.Restart  // 0 → 360 → 0 → 360...
)
```

---

## بخش ۳ — Multiple Infinite Animations

```kotlin
val infiniteTransition = rememberInfiniteTransition(label = "infinite")

val size by infiniteTransition.animateFloat(
    initialValue = 50f,
    targetValue = 100f,
    animationSpec = infiniteRepeatable(tween(1000), RepeatMode.Reverse),
    label = "size"
)

val color by infiniteTransition.animateColor(
    initialValue = Color.Red,
    targetValue = Color.Blue,
    animationSpec = infiniteRepeatable(tween(2000), RepeatMode.Reverse),
    label = "color"
)

val offsetY by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 50f,
    animationSpec = infiniteRepeatable(tween(1500), RepeatMode.Reverse),
    label = "offsetY"
)
```

---

## بخش ۴ — Loading Spinner

```kotlin
val rotation by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 360f,
    animationSpec = infiniteRepeatable(
        animation = tween(1000),
        repeatMode = RepeatMode.Restart
    ),
    label = "rotation"
)

Box(
    modifier = Modifier
        .size(50.dp)
        .graphicsLayer { rotationZ = rotation }
        .background(Color.Blue, CircleShape)
)
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `label` | همیشه label برای debugging |
| infinite animation بدون `rememberInfiniteTransition` | `rememberInfiniteTransition` استفاده کنید |
| heavy work در animation | animation را simple نگه دارید |
| forget `RepeatMode` | `RepeatMode` را مشخص کنید |
| infinite animation در lazy list | فقط برای visible items |

---

## جمع‌بندی

در این جلسه `rememberInfiniteTransition`، `animateFloat`/`animateColor`، `RepeatMode` و loading animations را یاد گرفتید.

**جلسهٔ بعد:** `11-compose-animation-graphics/session-86-drawing-app-project/` — پروژه نقاشی تعاملی
