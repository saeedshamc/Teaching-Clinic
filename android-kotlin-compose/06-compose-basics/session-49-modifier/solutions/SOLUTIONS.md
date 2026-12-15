# راه‌حل تمرین‌های جلسه ۴۹

## آسان

```kotlin
Modifier.size(100.dp)
Modifier.padding(16.dp)
Modifier.background(Color.Red)
```

## متوسط

```kotlin
Modifier.fillMaxWidth().fillMaxHeight()
Modifier.clip(RoundedCornerShape(8.dp))
```

## سخت

```kotlin
Modifier
    .size(120.dp)
    .clip(RoundedCornerShape(16.dp))
    .background(Color.Blue)
    .padding(16.dp)
```

```kotlin
Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) { }
```
