# راه‌حل تمرین‌های جلسه ۱۷

## آسان

```kotlin
interface Shape { fun area(): Double }
class Circle(val r: Double) : Shape { override fun area() = Math.PI * r * r }
class Rectangle(val w: Double, val h: Double) : Shape { override fun area() = w * h }
```

## متوسط

### ۴. abstract
```kotlin
abstract class Vehicle {
    abstract fun start()
    open fun stop() = println("Stopped")
}
class Car : Vehicle() {
    override fun start() = println("Car started")
}
```

### ۵. delegation
```kotlin
interface Repo { fun save(x: String) }
class RealRepo : Repo { override fun save(x: String) = println("Saved $x") }
class LoggingRepo(private val repo: Repo) : Repo by repo {
    override fun save(x: String) { println("Logging: $x"); repo.save(x) }
}
```

## سخت

### ۶ و ۷
```kotlin
interface HasName { val name: String }
class User(override val name: String) : HasName
class Product(override val name: String) : HasName
// ترکیب با delegation در پروژه main کافی است
```
