# راه‌حل تمرین‌های جلسه ۴۸

## آسان

```kotlin
Text("Title", style = MaterialTheme.typography.headlineMedium)
```

```kotlin
Button(onClick = {}) { Text("Click") }
OutlinedButton(onClick = {}) { Text("Click") }
TextButton(onClick = {}) { Text("Click") }
```

```kotlin
Icon(Icons.Filled.Star, "Star")
```

## متوسط

```kotlin
Card { Column(Modifier.padding(16.dp)) { Text("Title") } }
```

```kotlin
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { /* items */ }
```

## سخت

```kotlin
@Composable
fun MyCard(title: String, onClick: () -> Unit) {
    Card(onClick = onClick) {
        Row {
            Icon(Icons.Filled.Star, "Star")
            Text(title)
        }
    }
}
```
