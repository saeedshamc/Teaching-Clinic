# راه‌حل تمرین‌های جلسه ۷

## آسان

### ۱. if expression
```kotlin
val max = if (a > b) a else b
```

### ۲. when
```kotlin
val name = when (day) {
    1 -> "Saturday"; 2 -> "Sunday"; 3 -> "Monday"
    4 -> "Tuesday"; 5 -> "Wednesday"; 6 -> "Thursday"; 7 -> "Friday"
    else -> "Unknown"
}
```

### ۳. for range
```kotlin
for (i in 1..10) println(i)
```

## متوسط

### ۴. when شرطی
```kotlin
val group = when {
    age < 13 -> "Child"
    age < 18 -> "Teenager"
    age < 65 -> "Adult"
    else -> "Senior"
}
```

### ۵. break/continue
```kotlin
for (i in 1..20) {
    if (i % 2 != 0) continue
    println(i)
}
```

## سخت

### ۶. FizzBuzz
```kotlin
for (i in 1..100) {
    when {
        i % 15 == 0 -> println("FizzBuzz")
        i % 3 == 0 -> println("Fizz")
        i % 5 == 0 -> println("Buzz")
        else -> println(i)
    }
}
```

### ۷. when type
```kotlin
fun describe(obj: Any): String = when (obj) {
    is String -> "String of length ${obj.length}"
    is Int -> "Integer $obj"
    is Double -> "Double $obj"
    is Boolean -> "Boolean $obj"
    else -> "Unknown type"
}
```
