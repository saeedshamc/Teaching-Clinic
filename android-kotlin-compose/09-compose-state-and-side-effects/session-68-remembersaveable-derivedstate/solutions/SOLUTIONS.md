# راه‌حل تمرین‌های جلسه ۶۸

## آسان

```kotlin
var count by rememberSaveable { mutableIntStateOf(0) }
```

```kotlin
val doubled by remember { derivedStateOf { count * 2 } }
```

## متوسط

```kotlin
@Parcelize
data class User(val name: String)
var user by rememberSaveable { mutableStateOf(User("Ali")) }
```

## سخت

```kotlin
// custom Saver
val saver = Saver(
    save = { it.toBundle() },
    restore = { User(it.getString("name")!!) }
)
var user by rememberSaveable(stateSaver = saver) { mutableStateOf(User("Ali")) }
```
