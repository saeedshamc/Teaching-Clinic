# راه‌حل تمرین‌های جلسه ۷۰

## آسان

```kotlin
LaunchedEffect(Unit) {
    delay(1000)
    // load data
}
```

```kotlin
LaunchedEffect(count) {
    // restart when count changes
}
```

## متوسط

```kotlin
LaunchedEffect(Unit) {
    viewModel.dataFlow.collect { data -> /* update UI */ }
}
```

## سخت

```kotlin
val scope = rememberCoroutineScope()
Button(onClick = { scope.launch { /* async work */ } }) { }
```
