# راه‌حل تمرین‌های جلسه ۱۰

## آسان

```kotlin
val nums = listOf(10, 20, 30, 40, 50)
println(nums.first())  // 10
println(nums.last())   // 50
val set = setOf(1, 2, 2, 3)
val map = mapOf("a" to 1, "b" to 2, "c" to 3)
println(map["b"])  // 2
```

## متوسط

```kotlin
val nums = listOf(1, 2, 3, 4, 5)
val doubled = nums.map { it * 2 }
val evens = nums.filter { it % 2 == 0 }
val mutable = mutableListOf(1, 2)
mutable.add(3); mutable.remove(1)
```

## سخت

### ۶. groupBy
```kotlin
val names = listOf("Ali", "Sara", "Ahmad", "Reza", "Saeed")
val grouped = names.groupBy { it.first() }
println(grouped)  // {A=[Ali, Ahmad], S=[Sara, Saeed], R=[Reza]}
```

### ۷. partition
```kotlin
val (evens, odds) = nums.partition { it % 2 == 0 }
println("Evens: $evens, Odds: $odds")
```
