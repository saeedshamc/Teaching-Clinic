# راه‌حل تمرین‌های جلسه ۸۴

## آسان

```kotlin
drawRect(color = Color.Red, topLeft = Offset(0f, 0f), size = Size(100f, 100f))
drawCircle(color = Color.Blue, radius = 50f, center = center)
drawLine(color = Color.Green, start = Offset(0f, 0f), end = Offset(100f, 100f), strokeWidth = 5f)
```

```kotlin
val path = Path().apply {
    moveTo(0f, 0f)
    lineTo(100f, 0f)
    lineTo(50f, 100f)
    close()
}
drawPath(path, color = Color.Yellow)
```

## متوسط

```kotlin
val brush = Brush.linearGradient(listOf(Color.Red, Color.Blue))
drawRect(brush = brush, size = size)
```

## سخت

```kotlin
Canvas(modifier = Modifier.pointerInput(Unit) {
    detectDragGestures { change, dragAmount ->
        // draw with drag
    }
}) {
    // draw based on points
}
```
