# راه‌حل تمرین‌های جلسه ۵۶

## آسان

```kotlin
LazyColumn {
    items((1..100).toList()) { item -> Text("Item $item") }
}
```

```kotlin
LazyRow {
    items((1..20).toList()) { item -> Text("Row $item") }
}
```

```kotlin
items(items, key = { it.id }) { item -> Text(item.name) }
```

## متوسط

```kotlin
LazyColumn(
    verticalArrangement = Arrangement.spacedBy(8.dp),
    contentPadding = PaddingValues(16.dp)
) { }
```

## سخت

```kotlin
LazyColumn {
    stickyHeader { Text("Header") }
    items(items) { Text(it) }
}
```

```kotlin
LazyColumn {
    item { LazyRow { items(rows) { Text(it) } } }
    items(items) { Text(it) }
}
```
