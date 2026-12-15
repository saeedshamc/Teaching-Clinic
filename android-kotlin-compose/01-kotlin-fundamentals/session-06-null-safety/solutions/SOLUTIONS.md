# راه‌حل تمرین‌های جلسه ۶

## آسان

### ۱ و ۲ و ۳
```kotlin
val s: String? = null
println(s?.length)          // null
val name = s ?: "Guest"
val obj: Any = 42
val str = obj as? String    // null
```

## متوسط

### ۴. let
```kotlin
val name: String? = "Saeed"
name?.let { println("Hello $it") }
```

### ۵. زنجیره
```kotlin
data class Address(val city: String)
data class Person(val address: Address?)
val p: Person? = null
val city = p?.address?.city   // null
```

## سخت

### ۶. تابع طول
```kotlin
fun safeLength(s: String?): Int = s?.length ?: 0
fun main() {
    println(safeLength(null))   // 0
    println(safeLength("hi"))   // 2
}
```

### ۷. NPE
```kotlin
val x: String? = null
println(x!!.length)
// KotlinNullPointerException: null cannot be cast...
```
این crash می‌کند چون `!!` به کامپایلر می‌گوید "من مطمئنم null نیست" — ولی بود.
