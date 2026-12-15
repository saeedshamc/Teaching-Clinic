# راه‌حل تمرین‌های جلسه ۸۵

## آسان

```kotlin
val infiniteTransition = rememberInfiniteTransition(label = "infinite")
val size by infiniteTransition.animateFloat(
    initialValue = 50f,
    targetValue = 100f,
    animationSpec = infiniteRepeatable(
        animation = tween(1000),
        repeatMode = RepeatMode.Reverse
    ),
    label = "size"
)
```

```kotlin
val color by infiniteTransition.animateColor(
    initialValue = Color.Red,
    targetValue = Color.Blue,
    animationSpec = infiniteRepeatable(
        animation = tween(2000),
        repeatMode = RepeatMode.Reverse
    ),
    label = "color"
)
```

## متوسط

```kotlin
val offsetY by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 50f,
    animationSpec = infiniteRepeatable(
        animation = tween(1500),
        repeatMode = RepeatMode.Reverse
    ),
    label = "offsetY"
)
```

## سخت

```kotlin
val rotation by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 360f,
    animationSpec = infiniteRepeatable(
        animation = tween(2000),
        repeatMode = RepeatMode.Restart
    ),
    label = "rotation"
)
```
