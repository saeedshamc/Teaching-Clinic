# راه‌حل تمرین‌های جلسه ۲۸

## آسان

```kotlin
import kotlinx.coroutines.*
fun main() = runBlocking {
    launch { delay(1000); println("Done") }
    val deferred = async { delay(500); 42 }
    println(deferred.await())
}
```

## متوسط

### ۴. parallel
```kotlin
val start = System.currentTimeMillis()
val d1 = async { delay(1000); "A" }
val d2 = async { delay(1000); "B" }
d1.await(); d2.await()
println("Took: ${System.currentTimeMillis() - start}ms")  // ~1000ms نه 2000
```

### ۵. job
```kotlin
val job = launch { repeat(10) { delay(500); println(it) } }
delay(1200); job.cancel()
```

## سخت

### ۶. benchmark
```kotlin
// sequential: ~2000ms, parallel: ~1000ms
```

### ۷. scope
```kotlin
val scope = CoroutineScope(Dispatchers.Default)
scope.launch { ... }
scope.cancel()
```
