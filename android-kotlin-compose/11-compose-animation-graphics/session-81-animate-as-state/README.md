# جلسه ۸۱ — animate*AsState و Animatable

## اهداف یادگیری

- `animateFloatAsState`، `animateColorAsState` و سایر animate*AsState را بشناسید.
- `Animatable` را برای manual animations استفاده کنید.
- Spring و tween animation specs را درک کنید.
- `LaunchedEffect` با `Animatable` را ترکیب کنید.

## پیش‌نیازها

- جلسهٔ ۸۰ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — animate*AsState

`animate*AsState` وقتی target value تغییر می‌کند، به‌صورت خودکار animate می‌کند:

```kotlin
var isExpanded by remember { mutableStateOf(false) }

val size by animateFloatAsState(
    targetValue = if (isExpanded) 200f else 50f,
    animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy),
    label = "size"
)

Box(
    modifier = Modifier
        .size(size.dp)
        .background(Color.Blue)
)
```

### Available animate*AsState

| Function | Type |
|---|---|
| `animateFloatAsState` | Float |
| `animateColorAsState` | Color |
| `animateDpAsState` | Dp |
| `animateIntAsState` | Int |
| `animateOffsetAsState` | IntOffset |
| `animateRectAsState` | Rect |
| `animateSizeAsState` | Size |

---

## بخش ۲ — Animation Specs

### Spring

```kotlin
animationSpec = spring(
    dampingRatio = Spring.DampingRatioMediumBouncy,
    stiffness = Spring.StiffnessLow
)
```

### Tween

```kotlin
animationSpec = tween(
    durationMillis = 500,
    easing = FastOutSlowInEasing
)
```

### Keyframes

```kotlin
animationSpec = keyframes {
    durationMillis = 1000
    0f at 0
    0.5f at 500
    1f at 1000
}
```

---

## بخش ۳ — Animatable

`Animatable` برای manual control روی animation:

```kotlin
val offsetX = remember { Animatable(0f) }

LaunchedEffect(targetOffset) {
    offsetX.animateTo(
        targetValue = targetOffset,
        animationSpec = spring()
    )
}

Box(
    modifier = Modifier
        .offset { IntOffset(offsetX.value.roundToInt(), 0) }
        .size(50.dp)
)
```

### Animatable Methods

| Method | کاربرد |
|---|---|
| `animateTo(target)` | animate به target |
| `snapTo(value)` | jump به value |
| `value` | current value |

---

## بخش ۴ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `label` | همیشه label برای debugging |
| heavy work در animation | animation را simple نگه دارید |
| `Animatable` بدون `LaunchedEffect` | `LaunchedEffect` برای trigger |
| infinite animation بدون cancel | `rememberInfiniteTransition` یا `LaunchedEffect` |
| animate در composable body | animate در state یا `LaunchedEffect` |

---

## جمع‌بندی

در این جلسه `animate*AsState`، `Animatable`، spring/tween/keyframes و manual animations را یاد گرفتید.

**جلسهٔ بعد:** `11-compose-animation-graphics/session-82-animated-visibility-content/` — AnimatedVisibility و AnimatedContent
