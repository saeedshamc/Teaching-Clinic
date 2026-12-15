# راه‌حل تمرین‌های جلسه ۲۳

## آسان

```kotlin
val sum = nums.fold(0) { acc, n -> acc + n }
val byAge = people.groupBy { it.age }
val (evens, odds) = nums.partition { it % 2 == 0 }
```

## متوسط

### ۴. flatMap
```kotlin
val flat = listOf(listOf(1,2), listOf(3,4)).flatMap { it }
```

### ۵. associate
```kotlin
val byId = users.associateBy { it.id }
```

## سخت

### ۶. groupingBy
```kotlin
val counts = people.groupingBy { it.age }.eachCount()
```

### ۷. sequence
```kotlin
val result = (1..1000000).asSequence()
    .filter { it % 2 == 0 }
    .map { it * it }
    .take(10)
    .toList()
```
