# راه‌حل تمرین‌های جلسه ۸۱

## آسان

```kotlin
val size by animateFloatAsState(
    targetValue = if (isExpanded) 200f else 50f,
    animationSpec = spring(),
    label = "size"
)
```

```kotlin
val color by animateColorAsState(
    targetValue = if (isExpanded) Color.Red else Color.Blue,
    animationSpec = tween(500),
    label = "color"
)
```

## متوسط

```kotlin
val offsetAnim = remember { Animatable(0f) }
LaunchedEffect(targetValue) {
    offsetAnim.animateTo(targetValue, spring())
}
```

## سخت

```kotlin
val progress by animateFloatAsState(
    targetValue = 1f,
    animationSpec = keyframes {
        durationMillis = 1000
        0f at 0
        0.5f at 500
        1f at 1000
    }
)
```
