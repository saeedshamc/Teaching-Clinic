# جلسه ۸۶ — پروژه نقاشی تعاملی

## اهداف یادگیری

- یک اپ نقاشی کامل با `Canvas` و gestures بسازید.
- `detectDragGestures` برای drawing استفاده کنید.
- Color picker و brush size controls اضافه کنید.
- Undo و clear functionality پیاده کنید.
- Stroke management با state lists.

## پیش‌نیازها

- جلسات ۸۱–۸۵ کامل شده باشد.
- Canvas و gestures را بشناسید.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پروژه Drawing App

یک اپ نقاشی با features زیر بسازید:

- Canvas برای drawing
- Drag gestures برای strokes
- Color picker برای brush color
- Brush size control
- Clear و undo buttons
- Stroke rendering با Path

---

## بخش ۲ — Architecture

### Data Model

```kotlin
data class StrokePath(
    val points: List<Offset>,
    val color: Color,
    val width: Float
)
```

### State Management

```kotlin
val strokes = remember { mutableStateListOf<StrokePath>() }
val currentPoints = remember { mutableStateListOf<Offset>() }
var currentColor by remember { mutableStateOf(Color.Black) }
var brushSize by remember { mutableStateOf(8f) }
```

### Drawing Logic

```kotlin
Canvas(
    modifier = Modifier
        .fillMaxSize()
        .pointerInput(Unit) {
            detectDragGestures(
                onDragStart = { offset ->
                    currentPoints.clear()
                    currentPoints.add(offset)
                },
                onDrag = { change, _ ->
                    change.consume()
                    currentPoints.add(change.position)
                },
                onDragEnd = {
                    if (currentPoints.size > 1) {
                        strokes.add(StrokePath(currentPoints.toList(), currentColor, brushSize))
                    }
                    currentPoints.clear()
                }
            )
        }
) {
    // Draw completed strokes
    strokes.forEach { stroke ->
        drawPath(
            path = Path().apply {
                moveTo(stroke.points.first().x, stroke.points.first().y)
                stroke.points.drop(1).forEach { point ->
                    lineTo(point.x, point.y)
                }
            },
            color = stroke.color,
            style = Stroke(width = stroke.width, cap = StrokeCap.Round, join = StrokeJoin.Round)
        )
    }

    // Draw current stroke
    if (currentPoints.size > 1) {
        drawPath(
            path = Path().apply {
                moveTo(currentPoints.first().x, currentPoints.first().y)
                currentPoints.drop(1).forEach { point ->
                    lineTo(point.x, point.y)
                }
            },
            color = currentColor,
            style = Stroke(width = brushSize, cap = StrokeCap.Round, join = StrokeJoin.Round)
        )
    }
}
```

---

## بخش ۳ — UI Components

### Toolbar

```kotlin
Surface(
    modifier = Modifier.fillMaxWidth(),
    color = MaterialTheme.colorScheme.surfaceVariant
) {
    Row(modifier = Modifier.padding(8.dp)) {
        listOf(Color.Black, Color.Red, Color.Blue, Color.Green).forEach { color ->
            Surface(
                modifier = Modifier.size(32.dp).padding(4.dp).background(color, CircleShape),
                onClick = { currentColor = color },
                shape = CircleShape
            ) { }
        }
        Button(onClick = { strokes.clear() }) { Text("Clear") }
        Button(onClick = { if (strokes.isNotEmpty()) strokes.removeAt(strokes.lastIndex) }) { Text("Undo") }
    }
}
```

### Brush Size Slider

```kotlin
Slider(
    value = brushSize,
    onValueChange = { brushSize = it },
    valueRange = 1f..50f
)
```

---

## بخش ۴ — Extensions

### Eraser Mode

```kotlin
var isEraser by remember { mutableStateOf(false) }

// Use BlendMode.Clear for eraser
style = Stroke(width = brushSize * 2)
blendMode = if (isEraser) BlendMode.Clear else BlendMode.SrcOver
```

### Save to Bitmap

```kotlin
fun saveDrawing(strokes: List<StrokePath>, width: Int, height: Int): Bitmap {
    val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
    val canvas = android.graphics.Canvas(bitmap)
    // draw strokes to canvas
    return bitmap
}
```

### Layers

```kotlin
val layers = remember { mutableStateListOf<MutableList<StrokePath>>() }
```

---

## بخش ۵ — Best Practices

| Practice | Implementation |
|---|---|
| State management | `mutableStateListOf` برای strokes |
| Gesture handling | `detectDragGestures` برای drawing |
| Path optimization | `Path` برای smooth lines |
| Color picker | `Surface` با `CircleShape` |
| Undo/Redo | `strokes` list manipulation |

---

## جمع‌بندی

در این جلسه اپ نقاشی کامل با Canvas، gestures، color picker و stroke management را پیاده کردید.

**فاز بعد:** `12-compose-forms-input/` — Forms و Input
