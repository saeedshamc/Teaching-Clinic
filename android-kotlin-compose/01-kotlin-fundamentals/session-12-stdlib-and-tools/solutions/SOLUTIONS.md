# راه‌حل تمرین‌های جلسه ۱۲

## آسان

```kotlin
fun checkPositive(x: Int) {
    require(x > 0) { "Must be positive" }
    println("OK: $x")
}
repeat(5) { println(it) }
val sb = StringBuilder().apply { append("Hello") }
```

## متوسط

### ۴. let
```kotlin
val name: String? = "Saeed"
name?.let { println("Hello $it") }
```

### ۵. lazy
```kotlin
val expensive by lazy {
    println("Computing...")
    (1..1000).sum()
}
println(expensive)
```

## سخت

### ۶. check
```kotlin
fun pop(list: MutableList<Int>): Int {
    check(list.isNotEmpty()) { "Cannot pop from empty list" }
    return list.removeAt(list.lastIndex)
}
```

### ۷. ترکیب
```kotlin
val user = User().apply {
    name = "Saeed"
    age = 30
}.let {
    println("${it.name} is ${it.age}")
}
```
