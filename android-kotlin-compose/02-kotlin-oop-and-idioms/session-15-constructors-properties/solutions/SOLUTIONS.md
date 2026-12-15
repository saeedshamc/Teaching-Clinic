# راه‌حل تمرین‌های جلسه ۱۵

## آسان

```kotlin
class Point(val x: Double, val y: Double) {
    constructor(r: Double, theta: Double) : this(r * kotlin.math.cos(theta), r * kotlin.math.sin(theta))
}
class Service { lateinit var client: String }
class Config { val data by lazy { loadData() } }
```

## متوسط

### ۴ و ۵
```kotlin
import kotlin.properties.Delegates
class User {
    var name by Delegates.observable("Guest") { _, old, new -> println("$old -> $new") }
}
class Account {
    var balance by Delegates.vetoable(0.0) { _, _, new -> new >= 0 }
}
```

## سخت

### ۶. map delegation
```kotlin
class Config(private val map: Map<String, Any?>) {
    val host: String by map
    val port: Int by map
}
```

### ۷. backing field
```kotlin
class Counter {
    private var _count = 0
    val count: Int get() = _count
    fun inc() { _count++ }
}
```
