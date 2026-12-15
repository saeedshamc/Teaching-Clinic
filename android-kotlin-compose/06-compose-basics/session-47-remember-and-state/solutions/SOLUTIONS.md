# راه‌حل تمرین‌های جلسه ۴۷

## آسان

```kotlin
var count by remember { mutableStateOf(0) }
```

```kotlin
var name by remember { mutableStateOf("Ali") }
```

```kotlin
Button(onClick = { count++ }) { Text("+") }
```

## متوسط

```kotlin
val doubled by remember { derivedStateOf { count * 2 } }
```

```kotlin
val items = remember { mutableStateListOf<String>() }
```

## سخت

```kotlin
var count by rememberSaveable { mutableStateOf(0) }
```

```kotlin
val map = remember { mutableStateMapOf<String, Int>() }
```
