# راه‌حل تمرین‌های جلسه ۷۹

## آسان

```kotlin
AnimatedContent(targetState = expanded) { isExpanded ->
    if (isExpanded) Text("Expanded") else Text("Collapsed")
}
```

```kotlin
transitionSpec = { fadeIn() togetherWith fadeOut() }
```

## متوسط

```kotlin
SharedTransitionLayout {
    // shared element transitions
}
```

```kotlin
Modifier.sharedBounds(
    sharedContentState = rememberSharedContentState(key = "image"),
    animatedVisibilityScope = this
)
```

## سخت

```kotlin
transitionSpec = {
    slideInVertically(spring(dampingRatio = Spring.DampingRatioMediumBouncy)) togetherWith
    fadeOut(spring(dampingRatio = Spring.DampingRatioMediumBouncy))
}
```
