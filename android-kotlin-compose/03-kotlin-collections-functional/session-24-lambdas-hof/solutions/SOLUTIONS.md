# راه‌حل تمرین‌های جلسه ۲۴

## آسان

```kotlin
val double = { x: Int -> x * 2 }
fun applyOp(x: Int, op: (Int) -> Int) = op(x)
applyOp(5) { it * 2 }   // trailing
```

## متوسط

### ۴. closure
```kotlin
fun adder(n: Int): (Int) -> Int = { x -> x + n }
val add5 = adder(5)
println(add5(10))  // 15
```

### ۵. function reference
```kotlin
fun isEven(x: Int) = x % 2 == 0
listOf(1,2,3,4).filter(::isEven)
```

## سخت

### ۶. زنجیره
```kotlin
val result = listOf(1, 2, 3)
    .map { it * 2 }
    .filter { it > 2 }
    .map { it + 1 }
```

### ۷. generic HOF
```kotlin
fun <T, R> List<T>.mapWith(transform: (T) -> R): List<R> =
    map { transform(it) }
```
