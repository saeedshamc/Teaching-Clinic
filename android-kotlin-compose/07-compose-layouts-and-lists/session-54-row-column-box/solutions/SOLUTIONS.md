# راه‌حل تمرین‌های جلسه ۵۴

## آسان

```kotlin
Row { Text("A"); Text("B"); Text("C") }
Column { Text("A"); Text("B"); Text("C") }
Box(contentAlignment = Alignment.Center) { Text("Center") }
```

## متوسط

```kotlin
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { }
Column(verticalArrangement = Arrangement.spacedBy(4.dp)) { }
```

```kotlin
Row {
    Text("Fixed")
    Text("Flexible", modifier = Modifier.weight(1f))
}
```

## سخت

```kotlin
Box {
    Text("Background", modifier = Modifier.align(Alignment.Center))
    Icon(Icons.Filled.Star, "", modifier = Modifier.align(Alignment.TopEnd))
}
```
