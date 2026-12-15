# راه‌حل تمرین‌های جلسه ۵۰

## آسان

```kotlin
@Stable
class User(val name: String)
```

```kotlin
class MutableUser(var name: String)
```

```kotlin
@Composable
fun Card(user: User) { Text(user.name) }
```

## متوسط

- Layout Inspector → recomposition count
- `val` به جای `var` برای immutable

## سخت

```kotlin
@Immutable
data class Item(val id: Int, val name: String)
```

```kotlin
val derived by remember { derivedStateOf { count * 2 } }
```
