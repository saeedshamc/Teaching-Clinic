# راه‌حل تمرین‌های جلسه ۱۵۱

## آسان

```kotlin
items(items, key = { it.id }) { item -> ... }
```

```kotlin
val display = remember(item.id) { expensiveComputation(item) }
```

## متوسط

```kotlin
val filtered by remember(items, query) {
    derivedStateOf { items.filter { it.title.contains(query) } }
}
```

```kotlin
data class StableItem(val id: Int, val title: String) // val-only = stable
```

## سخت

برای انیمیشن از `graphicsLayer` به‌جای تغییر `Modifier` استفاده کنید تا recomposition ایجاد نشود.
