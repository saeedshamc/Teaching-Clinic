# راه‌حل تمرین‌های جلسه ۶۰

## آسان

```kotlin
items(contacts, key = { it.id }) { contact -> ContactRow(contact) }
```

```kotlin
items(contacts, key = { it.id }, contentType = { "contact" }) { }
```

```kotlin
@Immutable
data class Contact(val id: Int, val name: String)
```

## متوسط

```kotlin
val firstVisible by remember { derivedStateOf { listState.firstVisibleItemIndex } }
```

```kotlin
val listState = rememberLazyListState()
LazyColumn(state = listState) { }
```

## سخت

- Paging 3: در فاز ۱۶ پوشش داده می‌شود
- animations: `Modifier.animateItem()` در Compose 1.7+
