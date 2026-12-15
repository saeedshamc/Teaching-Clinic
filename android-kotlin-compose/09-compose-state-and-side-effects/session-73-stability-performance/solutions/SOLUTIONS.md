# راه‌حل تمرین‌های جلسه ۷۳

## آسان

```kotlin
@Stable
class User(val name: String, val age: Int)
```

```kotlin
val user = remember { User("Ali", 30) }
```

```kotlin
val fullName by remember { derivedStateOf { "$first $last" } }
```

## متوسط

```kotlin
val listState = rememberLazyListState()
LazyColumn(state = listState) { }
```

## سخت

```kotlin
@Stable
class MyModifier : Modifier.Element
```
