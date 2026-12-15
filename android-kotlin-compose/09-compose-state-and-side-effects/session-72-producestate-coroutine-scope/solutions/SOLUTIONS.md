# راه‌حل تمرین‌های جلسه ۷۲

## آسان

```kotlin
val data by produceState(initialValue = "Loading...") {
    delay(1000)
    value = "Loaded"
}
```

```kotlin
val scope = rememberCoroutineScope()
Button(onClick = { scope.launch { /* work */ } }) { }
```

## متوسط

```kotlin
val data by produceState(initialValue = null) {
    try {
        value = api.getData()
    } catch (e: Exception) {
        value = "Error: ${e.message}"
    }
}
```

## سخت

```kotlin
val data by produceState(initialValue = emptyList()) {
    combine(flow1, flow2) { a, b -> a + b }
        .collect { value = it }
}
```
