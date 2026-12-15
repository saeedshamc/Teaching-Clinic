# راه‌حل تمرین‌های جلسه ۲۶

## آسان

```kotlin
val total = orders.filter { it.status == "completed" }.sumOf { it.amount }
val byCustomer = orders.groupBy { it.customer }
orders.filter { it.amount > 50 }.onEach { println(it.id) }
```

## متوسط

### ۴. fold
```kotlin
val stats = orders.fold(Stats(0.0, 0, 0.0)) { acc, o ->
    Stats(acc.total + o.amount, acc.count + 1, maxOf(acc.max, o.amount))
}
```

### ۵. associate
```kotlin
val byId = orders.associateBy { it.id }
```

## سخت

### ۶. immutable
```kotlin
val updated = orders.map { it.copy(amount = it.amount * 1.1) }
```

### ۷. chain
```kotlin
val result = orders
    .filter { it.status == "completed" }
    .map { it.amount }
    .groupBy { it > 100 }
    .mapValues { (_, list) -> list.sum() }
```
