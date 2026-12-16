# راه‌حل تمرین‌های جلسه ۱۳۹

## آسان

```kotlin
LazyColumn {
    items(patients) { p ->
        ListItem(
            headlineContent = { Text(p.name) },
            supportingContent = { Text(p.room) },
            modifier = Modifier.clickable { onSelect(p) }
        )
    }
}
```

## متوسط

```kotlin
if (isCompact) {
    if (selected == null) List() else Detail()
} else {
    Row { List(Modifier.weight(1f)); Detail(Modifier.weight(2f)) }
}
```

## سخت

```kotlin
var selected by rememberSaveable { mutableStateOf<Patient?>(null) }
```
