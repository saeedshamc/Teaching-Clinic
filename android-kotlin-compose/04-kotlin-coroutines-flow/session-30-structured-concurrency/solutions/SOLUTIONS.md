# راه‌حل تمرین‌های جلسه ۳۰

## آسان

```kotlin
coroutineScope {
    launch { delay(100); println("A") }
    launch { delay(200); println("B") }
}

supervisorScope {
    launch { try { throw Exception() } catch(e: Exception) { println("Caught") } }
    launch { delay(100); println("Still runs") }
}
```

## متوسط

### ۴. child-parent
```kotlin
val parent = Job()
val scope = CoroutineScope(Dispatchers.Default + parent)
scope.launch { ... }
parent.cancel()  // childها هم cancel می‌شوند
```

### ۵. async cancel
```kotlin
val deferred = async { delay(5000); "Result" }
deferred.cancel()
println(deferred.await())  // CancellationException یا "Cancelled"
```

## سخت

### ۶. scope lifecycle
```kotlin
val scope = CoroutineScope(Dispatchers.Default + Job())
// استفاده
scope.cancel()  // cleanup
```

### ۷. exception
```kotlin
coroutineScope {
    launch { throw Exception("Fail") }
    // coroutineScope exception را propagate می‌کند
}
```
