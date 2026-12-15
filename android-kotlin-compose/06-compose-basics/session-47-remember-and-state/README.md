# جلسه ۴۷ — State و remember

## اهداف یادگیری

- `remember` و `mutableStateOf` را بفهمید.
- State types مختلف را بشناسید (`mutableStateListOf`, `mutableStateMapOf`).
- `rememberSaveable` را برای state بقا استفاده کنید.
- `derivedStateOf` را برای computed values بشناسید.
- State hoisting را درک کنید.

## پیش‌نیازها

- جلسهٔ ۴۶ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — State چیست؟

در Compose، UI از state ساخته می‌شود. وقتی state تغییر می‌کند، UI دوباره render می‌شود (recomposition).

```kotlin
var count by remember { mutableStateOf(0) }
```

- `remember` — مقدار را در composition نگه می‌دارد
- `mutableStateOf` — یک state object که قابل تغییر است
- `by` — Kotlin delegate — خواندن/نوشتن مستقیم روی state

### بدون remember

```kotlin
var count = 0  // BAD — با recomposition reset می‌شود
```

### با remember

```kotlin
var count by remember { mutableStateOf(0) }  // GOOD — حفظ می‌شود
```

---

## بخش ۲ — انواع State

```kotlin
// primitive
var count by remember { mutableStateOf(0) }
var name by remember { mutableStateOf("Ali") }
var isActive by remember { mutableStateOf(true) }

// list
val items = remember { mutableStateListOf<String>() }
items.add("Item 1")
items.removeAt(0)

// map
val map = remember { mutableStateMapOf<String, Int>() }
map["key"] = 42

// derived
val doubled by remember { derivedStateOf { count * 2 } }
```

### mutableStateListOf

```kotlin
val items = remember { mutableStateListOf("A", "B", "C") }

items.add("D")        // Compose می‌داند
items[0] = "X"        // Compose می‌داند
items.removeAt(1)     // Compose می‌داند
```

---

## بخش ۳ — rememberSaveable

برای state که باید بعد از process death یا configuration change (rotation) حفظ شود:

```kotlin
var count by rememberSaveable { mutableStateOf(0) }
var name by rememberSaveable { mutableStateOf("Ali") }
```

`rememberSaveable` از `Bundle` برای save/restore استفاده می‌کند — برای primitive types و Parcelable کار می‌کند.

برای custom types:

```kotlin
@Parcelize
data class User(val name: String, val age: Int)

var user by rememberSaveable { mutableStateOf(User("Ali", 30)) }
```

---

## بخش ۴ — derivedStateOf

برای computed values که فقط وقتی dependencies تغییر کنند محاسبه شوند:

```kotlin
val doubled by remember { derivedStateOf { count * 2 } }
val isEven by remember { derivedStateOf { count % 2 == 0 } }
```

بدون `derivedStateOf`:

```kotlin
Text("Doubled: ${count * 2}")  // هر بار محاسبه می‌شود
```

با `derivedStateOf`:

```kotlin
val doubled by remember { derivedStateOf { count * 2 } }
Text("Doubled: $doubled")      // فقط وقتی count تغییر کند
```

---

## بخش ۵ — State Hoisting

الگوی درست: state را به composable والد hoist کنید و به composableهای پایین‌تر به‌صورت parameter پاس دهید:

```kotlin
// BAD — state داخل composable
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    CounterDisplay(count) { count++ }
}

// GOOD — state hoisted
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }
    Counter(count = count, onIncrement = { count++ })
}

@Composable
fun Counter(count: Int, onIncrement: () -> Unit) {
    Column {
        Text("Count: $count")
        Button(onClick = onIncrement) { Text("+") }
    }
}
```

مزیت: composable قابل reuse است، تست آسان‌تر است، state predictable است.

---

## بخش ۶ — Snapshot State vs MutableState

```kotlin
// Snapshot state — برای Compose
var count by remember { mutableStateOf(0) }

// Mutable state — برای non-Compose
val mutableList = mutableListOf<String>()
mutableList.add("Item")  // Compose نمی‌فهمد
```

برای list/map از `mutableStateListOf`/`mutableStateMapOf` استفاده کنید.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `var count = 0` بدون remember | `remember { mutableStateOf(0) }` |
| `remember` برای configuration change | `rememberSaveable` |
| `mutableListOf` در Compose | `mutableStateListOf` |
| state در composable پایین‌تر | state hoisting به composable والد |
| mutation مستقیم در `mutableStateOf` | `value = newValue` یا `by` delegate |

---

## جمع‌بندی

در این جلسه `remember`، `mutableStateOf`، `rememberSaveable`، `derivedStateOf` و state hoisting را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-48-basic-components/` — کامپوننت‌های پایه
