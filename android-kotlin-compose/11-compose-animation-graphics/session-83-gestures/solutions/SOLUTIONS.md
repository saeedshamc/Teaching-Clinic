# راه‌حل تمرین‌های جلسه ۸۳

## آسان

```kotlin
.pointerInput(Unit) {
    detectTapGestures(
        onTap = { },
        onDoubleTap = { },
        onLongPress = { }
    )
}
```

```kotlin
.pointerInput(Unit) {
    detectDragGestures { change, dragAmount ->
        change.consume()
        offsetX += dragAmount.x
        offsetY += dragAmount.y
    }
}
```

```kotlin
.pointerInput(Unit) {
    detectTransformGestures { _, pan, zoom, rot ->
        scale *= zoom
        rotation += rot
    }
}
```

## متوسط

```kotlin
.pointerInput(Unit) {
    detectHorizontalDragGestures { _, dragAmount ->
        offsetX += dragAmount
    }
}
```

## سخت

```kotlin
.pointerInput(Unit) {
    awaitEachGesture {
        awaitFirstDown()
        // custom gesture logic
    }
}
```
