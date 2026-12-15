# راه‌حل تمرین‌های جلسه ۲۹

## آسان

```kotlin
launch(Dispatchers.Default) { println("Default: ${Thread.currentThread().name}") }
launch(Dispatchers.IO) { println("IO: ${Thread.currentThread().name}") }
```

## متوسط

### ۴. CPU vs IO
```kotlin
val cpu = launch(Dispatchers.Default) { heavyComputation() }
val io = launch(Dispatchers.IO) { networkCall() }
cpu.join(); io.join()
```

### ۵. scope
```kotlin
val scope = CoroutineScope(Dispatchers.Default)
scope.launch { ... }
scope.cancel()
```

## سخت

### ۶. benchmark
```kotlin
val start = System.currentTimeMillis()
withContext(Dispatchers.Default) { repeat(4) { launch { cpuWork() } }.forEach { it.join() } }
println("Parallel: ${System.currentTimeMillis() - start}ms")
```

### ۷. context
```kotlin
val job = Job()
val scope = CoroutineScope(Dispatchers.IO + job)
```
