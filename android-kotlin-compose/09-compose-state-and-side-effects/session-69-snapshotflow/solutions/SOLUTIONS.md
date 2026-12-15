# راه‌حل تمرین‌های جلسه ۶۹

## آسان

```kotlin
LaunchedEffect(Unit) {
    snapshotFlow { searchQuery }
        .debounce(500)
        .collectLatest { query -> /* search */ }
}
```

## متوسط

```kotlin
snapshotFlow { searchQuery }
    .filter { it.isNotBlank() }
    .distinctUntilChanged()
    .debounce(500)
    .collectLatest { /* search */ }
```

## سخت

```kotlin
combine(
    snapshotFlow { query },
    snapshotFlow { category }
) { q, c -> Pair(q, c) }
.collectLatest { (q, c) -> /* search */ }
```
