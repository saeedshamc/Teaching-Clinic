# جلسه ۷۳ — Stability و Performance

## اهداف یادگیری

- `@Stable` و `@Immutable` را بشناسید.
- `derivedStateOf` را برای computed state استفاده کنید.
- Recomposition را بهینه کنید.
- `remember` و `key` برای performance.
- Compose performance best practices را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۷۲ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Stability چیست؟

Compose برای recomposition به stability نیاز دارد — stable types به Compose می‌گویند که مقادیرشان تغییر نمی‌کند:

### `@Stable`

```kotlin
@Stable
class User(val name: String, val age: Int)
```

### `@Immutable`

```kotlin
@Immutable
data class Point(val x: Int, val y: Int)
```

### چه زمانی استفاده می‌شود؟

- وقتی می‌خواهید Compose بداند که object تغییر نمی‌کند
- برای data classes و value objects
- برای avoiding unnecessary recomposition

---

## بخش ۲ — derivedStateOf

`derivedStateOf` برای computed state که فقط وقتی dependencies تغییر کنند recompute می‌شود:

```kotlin
val firstName by remember { mutableStateOf("Ali") }
val lastName by remember { mutableStateOf("Ahmadi") }

val fullName by remember {
    derivedStateOf { "$firstName $lastName" }
}
```

### چه زمانی استفاده می‌شود؟

- وقتی می‌خواهید state را از stateهای دیگر محاسبه کنید
- وقتی می‌خواهید از unnecessary recomposition جلوگیری کنید
- برای complex calculations

---

## بخش ۳ — remember برای Stability

```kotlin
@Composable
fun UserCard() {
    // stable object — فقط یک بار ساخته می‌شود
    val user = remember { User("Ali", 30) }

    Text("${user.name} (${user.age})")
}
```

### بدون remember

```kotlin
@Composable
fun UserCard() {
    // unstable — در هر recomposition دوباره ساخته می‌شود
    val user = User("Ali", 30)

    Text("${user.name} (${user.age})")
}
```

---

## بخش ۴ — key برای Lazy Lists

```kotlin
LazyColumn {
    items(
        items = users,
        key = { it.id }  // stable key برای هر item
    ) { user ->
        UserItem(user)
    }
}
```

### چرا key مهم است؟

- Compose می‌تواند items را identify کند
- از unnecessary recomposition جلوگیری می‌کند
- برای animations و transitions مهم است

---

## بخش ۵ — Performance Best Practices

| Practice | Benefit |
|---|---|
| `@Stable`/`@Immutable` | Prevent unnecessary recomposition |
| `remember` | Cache expensive objects |
| `derivedStateOf` | Compute only when needed |
| `key()` | Stable item identity |
| `LazyColumn`/`LazyRow` | Efficient lists |
| `Modifier` reuse | Avoid recreation |
| `LaunchedEffect` keys | Proper coroutine lifecycle |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| unstable objects در composable | `@Stable` یا `remember` |
| heavy computation در composable | `derivedStateOf` یا ViewModel |
| forget `key` در lazy lists | همیشه `key` برای items |
| `remember` برای non-stable | فقط برای stable values |
| unnecessary recomposition | `derivedStateOf` برای computed |

---

## جمع‌بندی

در این جلسه `@Stable`، `derivedStateOf`، `remember`، `key` و performance best practices را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-74-timer-app-project/` — پروژه Timer App
