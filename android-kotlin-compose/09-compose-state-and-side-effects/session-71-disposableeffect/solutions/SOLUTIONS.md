# راه‌حل تمرین‌های جلسه ۷۱

## آسان

```kotlin
DisposableEffect(Unit) {
    // setup
    onDispose {
        // cleanup
    }
}
```

## متوسط

```kotlin
DisposableEffect(listener) {
    sensorManager.registerListener(listener)
    onDispose {
        sensorManager.unregisterListener(listener)
    }
}
```

## سخت

```kotlin
@Composable
fun rememberObserver(
    onStart: () -> Unit,
    onStop: () -> Unit
): LifecycleObserver = remember {
    LifecycleEventObserver { _, event ->
        when (event) {
            Lifecycle.Event.ON_START -> onStart()
            Lifecycle.Event.ON_STOP -> onStop()
            else -> {}
        }
    }
}
```
