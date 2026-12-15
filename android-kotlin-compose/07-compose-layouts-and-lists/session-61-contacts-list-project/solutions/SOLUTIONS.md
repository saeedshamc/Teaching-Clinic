# راه‌حل تمرین‌های جلسه ۶۱

## آسان

```kotlin
LazyColumn { items(contacts, key = { it.id }) { ContactRow(it) } }
```

```kotlin
OutlinedTextField(value = query, onValueChange = { query = it })
```

```kotlin
Box(Modifier.size(48.dp).background(color, CircleShape), contentAlignment = Center) {
    Text(name.first().toString())
}
```

## متوسط

```kotlin
// section header
stickyHeader { Text("A") }
items(groupA) { ContactRow(it) }
```

```kotlin
IconButton(onClick = { /* call */ }) { Icon(Icons.Filled.Call, "Call") }
```

## سخت

```kotlin
// add — dialog یا FAB
FloatingActionButton { Icon(Icons.Filled.Add, "Add") }
```

```kotlin
// persist — SharedPreferences
prefs.edit().putString("contacts", json).apply()
```
