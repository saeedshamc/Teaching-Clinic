# جلسه ۸۳ — Gestureها

## اهداف یادگیری

- `detectTapGestures` را برای tap/double-tap/long-press بشناسید.
- `detectDragGestures` را برای drag movement استفاده کنید.
- `detectTransformGestures` را برای pinch zoom و rotation استفاده کنید.
- `pointerInput` و `awaitEachGesture` را درک کنید.

## پیش‌نیازها

- جلسهٔ ۸۲ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Tap Gestures

```kotlin
Box(
    modifier = Modifier
        .size(150.dp)
        .background(Color.Blue)
        .pointerInput(Unit) {
            detectTapGestures(
                onTap = { /* single tap */ },
                onDoubleTap = { /* double tap */ },
                onLongPress = { /* long press */ }
            )
        }
)
```

### Callbacks

| Callback | Trigger |
|---|---|
| `onTap` | Single tap |
| `onDoubleTap` | Double tap |
| `onLongPress` | Long press |
| `onPress` | Press down |

---

## بخش ۲ — Drag Gestures

```kotlin
var offsetX by remember { mutableFloatStateOf(0f) }
var offsetY by remember { mutableFloatStateOf(0f) }

Box(
    modifier = Modifier
        .offset { IntOffset(offsetX.roundToInt(), offsetY.roundToInt()) }
        .size(100.dp)
        .background(Color.Red)
        .pointerInput(Unit) {
            detectDragGestures { change, dragAmount ->
                change.consume()
                offsetX += dragAmount.x
                offsetY += dragAmount.y
            }
        }
)
```

### Horizontal/Vertical Drag

```kotlin
.pointerInput(Unit) {
    detectHorizontalDragGestures { change, dragAmount ->
        change.consume()
        offsetX += dragAmount
    }
}

.pointerInput(Unit) {
    detectVerticalDragGestures { change, dragAmount ->
        change.consume()
        offsetY += dragAmount
    }
}
```

---

## بخش ۳ — Transform Gestures

`detectTransformGestures` برای pinch zoom، rotation و pan:

```kotlin
var scale by remember { mutableFloatStateOf(1f) }
var rotation by remember { mutableFloatStateOf(0f) }
var offsetX by remember { mutableFloatStateOf(0f) }
var offsetY by remember { mutableFloatStateOf(0f) }

Box(
    modifier = Modifier
        .graphicsLayer {
            scaleX = scale
            scaleY = scale
            rotationZ = rotation
        }
        .offset { IntOffset(offsetX.roundToInt(), offsetY.roundToInt()) }
        .size(150.dp)
        .background(Color.Green)
        .pointerInput(Unit) {
            detectTransformGestures { _, pan, zoom, rot ->
                scale *= zoom
                rotation += rot
                offsetX += pan.x
                offsetY += pan.y
            }
        }
)
```

---

## بخش ۴ — Custom Gestures با awaitEachGesture

```kotlin
.pointerInput(Unit) {
    awaitEachGesture {
        awaitFirstDown()
        // custom gesture logic
        do {
            val event = awaitPointerEvent()
            // process event
        } while (event.changes.any { it.pressed })
    }
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `change.consume()` | همیشه consume کنید |
| heavy work در gesture callback | gesture را simple نگه دارید |
| forget `pointerInput` key | key برای restart |
| nested gestures بدون consume | consume برای avoid conflict |
| gesture در lazy list | فقط برای visible items |

---

## جمع‌بندی

در این جلسه `detectTapGestures`، `detectDragGestures`، `detectTransformGestures` و custom gestures را یاد گرفتید.

**جلسهٔ بعد:** `11-compose-animation-graphics/session-84-canvas-drawing/` — Canvas و Custom Drawing
