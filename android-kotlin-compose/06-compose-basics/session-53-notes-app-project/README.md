# جلسه ۵۳ — پروژه Notes App

## اهداف یادگیری

- همهٔ مفاهیم فاز ۵ (مبانی Compose) را در یک پروژهٔ واقعی ترکیب کنید.
- یک اپ Notes کامل با add/delete بسازید.
- State hoisting و UDF را در عمل ببینید.
- LazyColumn برای لیست استفاده کنید.
- Preview برای composableها بسازید.

## پیش‌نیازها

- جلسات ۴۶ تا ۵۲ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Notes App** با این قابلیت‌ها:

1. لیست notes با `LazyColumn`
2. افزودن note با title و content
3. حذف note با دکمه delete
4. State hoisting — composableها stateless
5. Preview برای composableها
6. `rememberSaveable` برای persist در rotation

---

## بخش ۲ — معماری

```
NotesApp (state holder)
├── NoteInput (stateless — title, content, onAdd)
├── NotesList (stateless — notes, onDelete)
│   └── NoteCard (stateless — note, onDelete)
└── EmptyState (stateless — shown when empty)
```

### Data Model

```kotlin
data class Note(
    val id: Int,
    val title: String,
    val content: String,
    val timestamp: Long = System.currentTimeMillis()
)
```

---

## بخش ۳ — پیاده‌سازی کامل

### MainActivity.kt

```kotlin
package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class Note(val id: Int, val title: String, val content: String)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                NotesApp()
            }
        }
    }
}

@Composable
fun NotesApp() {
    val notes = remember { mutableStateListOf<Note>() }
    var title by remember { mutableStateOf("") }
    var content by remember { mutableStateOf("") }
    var nextId by remember { mutableStateOf(1) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Notes", style = MaterialTheme.typography.headlineMedium)

        NoteInput(
            title = title,
            content = content,
            onTitleChange = { title = it },
            onContentChange = { content = it },
            onAdd = {
                if (title.isNotBlank()) {
                    notes.add(Note(nextId++, title, content))
                    title = ""
                    content = ""
                }
            }
        )

        NotesList(notes = notes, onDelete = { notes.remove(it) })
    }
}

@Composable
fun NoteInput(
    title: String,
    content: String,
    onTitleChange: (String) -> Unit,
    onContentChange: (String) -> Unit,
    onAdd: () -> Unit
) {
    Column {
        OutlinedTextField(
            value = title,
            onValueChange = onTitleChange,
            label = { Text("Title") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )
        OutlinedTextField(
            value = content,
            onValueChange = onContentChange,
            label = { Text("Content") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )
        Button(onClick = onAdd, modifier = Modifier.padding(vertical = 8.dp)) {
            Text("Add Note")
        }
    }
}

@Composable
fun NotesList(notes: List<Note>, onDelete: (Note) -> Unit) {
    if (notes.isEmpty()) {
        EmptyState()
    } else {
        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(notes, key = { it.id }) { note ->
                NoteCard(note = note, onDelete = { onDelete(note) })
            }
        }
    }
}

@Composable
fun EmptyState() {
    Box(
        modifier = Modifier.fillMaxSize(),
        contentAlignment = Alignment.Center
    ) {
        Text(
            "No notes yet.\nAdd your first note!",
            style = MaterialTheme.typography.bodyLarge
        )
    }
}

@Composable
fun NoteCard(note: Note, onDelete: () -> Unit) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(note.title, style = MaterialTheme.typography.titleMedium)
                Text(note.content, style = MaterialTheme.typography.bodyMedium)
            }
            IconButton(onClick = onDelete) {
                Icon(Icons.Filled.Delete, contentDescription = "Delete")
            }
        }
    }
}

// Previews
@Preview(showBackground = true)
@Composable
fun NotesAppPreview() {
    MaterialTheme {
        NotesApp()
    }
}

@Preview(showBackground = true)
@Composable
fun NoteCardPreview() {
    MaterialTheme {
        NoteCard(Note(1, "Shopping", "Buy milk and eggs"), onDelete = {})
    }
}
```

---

## بخش ۴ — چه چیزی یاد گرفتیم

- `@Composable` و composable tree
- `remember` و `mutableStateOf`
- State hoisting و UDF
- `LazyColumn` برای لیست
- `Card`، `Button`، `TextField`، `IconButton`
- Preview برای هر composable
- `mutableStateListOf` برای لیست state

---

## بخش ۵ — گام‌های بعدی (برای پروژه‌های بعدی)

- ViewModel برای state management
- Room برای persistence
- Navigation Compose برای multi-screen
- Hilt برای DI

---

## جمع‌بندی

این پروژه فاز ۵ (مبانی Compose) را جمع‌بندی می‌کند — همهٔ مفاهیم در یک اپ واقعی.

**فاز بعدی:** فاز ۶ — Layoutها و لیست‌ها (جلسات ۵۴–۶۱)
