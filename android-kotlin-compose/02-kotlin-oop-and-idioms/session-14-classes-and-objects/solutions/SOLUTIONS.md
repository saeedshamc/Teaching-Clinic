# راه‌حل تمرین‌های جلسه ۱۴

## آسان

```kotlin
class Car(val brand: String, val model: String) {
    fun drive() = println("Driving $brand $model")
}
object Colors { const val RED = "#FF0000"; const val BLUE = "#0000FF" }
class User(val name: String) {
    companion object { fun create(name: String) = User(name) }
}
```

## متوسط

### ۴. getter/setter
```kotlin
class Account {
    var balance = 0.0
        set(value) { if (value >= 0) field = value }
}
```

### ۵. init
```kotlin
class Person(val name: String, age: Int) {
    var age = age
    init { require(age >= 0) }
}
```

## سخت

### ۶. nested/inner
```kotlin
class Outer {
    val x = 10
    class Nested { fun f() = "static" }
    inner class Inner { fun g() = x + 1 }
}
```

### ۷. Logger
```kotlin
object Logger {
    private val logs = mutableListOf<String>()
    fun log(msg: String) { logs.add(msg); println(msg) }
    fun all() = logs.toList()
}
```
