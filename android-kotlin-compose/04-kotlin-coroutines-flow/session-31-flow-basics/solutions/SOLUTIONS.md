# راه‌حل تمرین‌های جلسه ۳۱

## آسان

```kotlin
val flow = flow { emit(1); emit(2) }
flowOf(1, 2, 3).collect { println(it) }
flow { emit(1); emit(2) }.map { it * 2 }.collect { println(it) }
```

## متوسط

### ۴. asFlow
```kotlin
listOf(1,2,3).asFlow().collect { println(it) }
```

### ۵. catch
```kotlin
flow { emit(1); throw Exception() }
    .catch { println("Error") }
    .collect { println(it) }
```

## سخت

### ۶. flowOn
```kotlin
flow { emit("data") }.flowOn(Dispatchers.IO).collect { ... }
```

### ۷. channelFlow
```kotlin
val flow = channelFlow {
    send(1); send(2); send(3)
}
```
