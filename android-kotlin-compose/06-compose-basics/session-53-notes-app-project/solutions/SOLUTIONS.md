# راه‌حل تمرین‌های جلسه ۵۳

## آسان

```kotlin
notes.add(Note(id, title, content))
```

```kotlin
LazyColumn { items(notes) { NoteCard(it) } }
```

```kotlin
IconButton(onClick = { notes.remove(note) }) { Icon(Delete, "Delete") }
```

## متوسط

```kotlin
var editingNote by remember { mutableStateOf<Note?>(null) }
```

```kotlin
val filtered = notes.filter { it.title.contains(search, ignoreCase = true) }
```

## سخت

- SharedPreferences: `prefs.edit().putString("notes", json).apply()`
- Room: در فاز ۱۶ پیاده می‌شود
- sort: `notes.sortedByDescending { it.date }`
