# راه‌حل تمرین‌های جلسه ۸۶

## آسان

```kotlin
.pointerInput(Unit) {
    detectDragGestures(
        onDragStart = { currentPoints.add(it) },
        onDrag = { change, _ -> currentPoints.add(change.position) },
        onDragEnd = { strokes.add(StrokePath(currentPoints.toList(), color, size)) }
    )
}
```

## متوسط

```kotlin
Slider(
    value = brushSize,
    onValueChange = { brushSize = it },
    valueRange = 1f..50f
)
```

```kotlin
Button(onClick = { if (strokes.isNotEmpty()) strokes.removeAt(strokes.lastIndex) }) {
    Text("Undo")
}
```

## سخت

```kotlin
// Save to bitmap
val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
val canvas = android.graphics.Canvas(bitmap)
// draw strokes to canvas
```
