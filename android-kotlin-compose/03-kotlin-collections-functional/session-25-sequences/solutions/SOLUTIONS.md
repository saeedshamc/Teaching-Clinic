# راه‌حل تمرین‌های جلسه ۲۵

## آسان

```kotlin
val seq = listOf(1,2,3).asSequence().filter { it > 1 }.toList()
val evens = generateSequence(2) { it + 2 }.take(5).toList()
val result = (1..100).asSequence().take(10).toList()
```

## متوسط

### ۴. fibonacci
```kotlin
fun fib(): Sequence<Long> = generateSequence(0L to 1L) { (a,b) -> b to (a+b) }.map { it.first }
```

### ۵. terminal
```kotlin
val seq = listOf(1,2,3,4,5).asSequence()
seq.count(); seq.firstOrNull(); seq.sum()
```

## سخت

### ۶. benchmark
```kotlin
import kotlin.system.measureTimeMillis
val time1 = measureTimeMillis { (1..1000000).filter { it % 2 == 0 }.map { it * it }.take(10).toList() }
val time2 = measureTimeMillis { (1..1000000).asSequence().filter { it % 2 == 0 }.map { it * it }.take(10).toList() }
println("Iterable: $time1 ms, Sequence: $time2 ms")
```

### ۷. constrainOnce
```kotlin
val seq = listOf(1,2,3).asSequence().constrainOnce()
seq.toList()  // OK
// seq.toList()  // ❌ IllegalStateException
```
