# راه‌حل تمرین‌های جلسه ۱۴۱

## آسان

```kotlin
NavigationBar {
    items.forEachIndexed { i, label ->
        NavigationBarItem(selected = tab == i, onClick = { tab = i }, ...)
    }
}
```

## متوسط

```kotlin
if (isCompact) {
    if (selected == null) List() else Detail()
} else {
    Row { List(weight(1f)); Divider(); Detail(weight(2f)) }
}
```

## سخت

```kotlin
var tab by rememberSaveable { mutableIntStateOf(0) }
var selected by rememberSaveable { mutableStateOf<Appointment?>(null) }
```
