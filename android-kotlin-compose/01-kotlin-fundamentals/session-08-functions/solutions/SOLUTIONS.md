# راه‌حل تمرین‌های جلسه ۸

## آسان

### ۱ و ۲ و ۳
```kotlin
fun add(a: Int, b: Int): Int = a + b
fun greet(name: String = "Guest") = println("Hello, $name!")
fun square(x: Int) = x * x
```

## متوسط

### ۴. named args
```kotlin
fun createUser(name: String, age: Int, city: String) {
    println("$name, $age, $city")
}
createUser(city = "Tehran", name = "Saeed", age = 30)
```

### ۵. vararg
```kotlin
fun average(vararg nums: Double): Double = nums.average()
average(10.0, 20.0, 30.0)  // 20.0
```

## سخت

### ۶. Pair
```kotlin
fun joinPair(a: String, b: String): Pair<String, String> = Pair(a, b)
val (x, y) = joinPair("Hello", "World")
println("$x, $y")
```

### ۷. overload
```kotlin
fun greet(name: String) = println("Hello, $name!")
fun greet(count: Int) = println("Hello! Count: $count")
greet("Saeed")  // Hello, Saeed!
greet(5)        // Hello! Count: 5
```
