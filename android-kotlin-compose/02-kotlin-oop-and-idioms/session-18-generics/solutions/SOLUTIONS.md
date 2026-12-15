# راه‌حل تمرین‌های جلسه ۱۸

## آسان

```kotlin
class Wrapper<T>(val value: T)
fun <T> List<T>.lastOrDefault(default: T): T = if (isEmpty()) default else last()
fun <T : Number> T.double(): Double = toDouble() * 2
```

## متوسط

### ۴. variance
```kotlin
interface Producer<out T> { fun produce(): T }
interface Consumer<in T> { fun consume(item: T) }
```

### ۵. star projection
```kotlin
fun sizeOf(list: List<*>) = list.size
```

## سخت

### ۶. where clause
```kotlin
interface Named { val name: String }
interface Aged { val age: Int }
fun <T> describe(p: T) where T : Named, T : Aged = "${p.name} is ${p.age}"
```

### ۷. reified
```kotlin
inline fun <reified T> List<*>.filterIsInstance(): List<T> =
    filterIsInstance(T::class.java).filterIsInstance<T>()
// یا ساده‌تر:
inline fun <reified T> Iterable<*>.ofType(): List<T> =
    filterIsInstance<T>()
```
