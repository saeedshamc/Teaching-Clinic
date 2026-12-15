# جلسه ۵۰ — Recomposition عمیق و Stability

## اهداف یادگیری

- Recomposition را عمیق‌تر بفهمید — چه چیزی trigger می‌کند و چه چیزی skip می‌شود.
- `@Stable` و `@Immutable` را بشناسید.
- Stability rules را درک کنید.
- `derivedStateOf` و `snapshotFlow` را برای optimization بشناسید.
- Recomposition را در Layout Inspector ببینید.

## پیش‌نیازها

- جلسهٔ ۴۹ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Recomposition دقیق‌تر

Recomposition وقتی اتفاق می‌افتد که:

1. State که در composition خوانده شده تغییر کند
2. `StateFlow`/`MutableState` مقدار جدید emit کند
3. `LaunchedEffect` یا `DisposableEffect` دوباره اجرا شود

### چه چیزی skip می‌شود؟

- composableهایی که parameterهایشان تغییر نکرده
- composableهایی که state نمی‌خوانند
- composableهایی که stable هستند

---

## بخش ۲ — Stability

### Stable

یک class stable است اگر:
- immutable باشد (فقط `val`)
- یا `@Stable` annotation داشته باشد
- یا Compose بتواند prove کند تغییر نمی‌کند

```kotlin
@Stable
class User(val name: String, val age: Int)

// یا بدون annotation — Compose می‌فهمد
data class Item(val id: Int, val name: String)
```

### Unstable

```kotlin
class MutableUser(var name: String)  // var → unstable
```

### @Immutable

برای classهایی که واقعاً immutable هستند ولی Compose نمی‌تواند prove کند:

```kotlin
@Immutable
data class Config(val apiUrl: String, val timeout: Int)
```

---

## بخش ۳ — چرا Stability مهم است؟

اگر یک composable parameter unstable باشد، Compose نمی‌تواند skip کند — همیشه recomposition می‌شود:

```kotlin
// stable — skip می‌شود اگر user تغییر نکند
@Composable
fun StableCard(user: User) { Text(user.name) }

// unstable — همیشه recomposition می‌شود
@Composable
fun UnstableCard(user: MutableUser) { Text(user.name) }
```

---

## بخش ۴ — derivedStateOf برای Optimization

```kotlin
// BAD — هر recomposition محاسبه می‌شود
val isEven = count % 2 == 0

// GOOD — فقط وقتی count تغییر کند
val isEven by remember { derivedStateOf { count % 2 == 0 } }
```

### وقتی از derivedStateOf استفاده کنیم؟

- computation گران است
- value فقط به یک state وابسته است
- می‌خواهید recomposition را کم کنید

---

## بخش ۵ — snapshotFlow

برای تبدیل snapshot state به Flow:

```kotlin
val searchQuery by remember { mutableStateOf("") }

LaunchedEffect(Unit) {
    snapshotFlow { searchQuery }
        .debounce(300)
        .collect { query ->
            // search with query
        }
}
```

`snapshotFlow` وقتی state تغییر کند emit می‌کند — برای search debounce عالی است.

---

## بخش ۶ — Recomposition در عمل

### Layout Inspector

`Tools > Layout Inspector` → recomposition count را ببینید:

- composableهایی که recomposition می‌شوند
- چند بار recomposition شده‌اند
- کدام state trigger کرده

### Recomposition tracing

```kotlin
// در gradle.properties
android.enableComposeCompilerMetrics=true
```

این compiler metrics می‌دهد — کدام composableها stable هستند.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `var` در data class | `val` برای immutability |
| mutableList در composable | `mutableStateListOf` |
| computed value بدون derivedStateOf | `derivedStateOf` برای گران |
| فراموش کردن `@Stable` | برای custom classes اضافه کنید |
| `LaunchedEffect` بدون key | key مناسب بدهید |

---

## جمع‌بندی

در این جلسه recomposition عمیق، stability، `@Stable`/`@Immutable`، `derivedStateOf` و `snapshotFlow` را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-51-previews/` — Preview
