# جلسه ۵۲ — State Hoisting و UDF

## اهداف یادگیری

- State hoisting را عمیق بفهمید — چرا و چگونه.
- Unidirectional Data Flow (UDF) را بشناسید.
- Stateless composable بسازید.
- `remember` vs `rememberSaveable` vs ViewModel state را درک کنید.
- Event handling در Compose را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۵۱ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — State Hoisting چیست؟

State hoisting یعنی state را به composable والد منتقل کنید و به composableهای پایین‌تر به‌صورت parameter پاس دهید:

```kotlin
// BAD — state داخل composable
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    Text("Count: $count")
    Button(onClick = { count++ }) { Text("+") }
}

// GOOD — state hoisted
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }
    Counter(count = count, onIncrement = { count++ })
}

@Composable
fun Counter(count: Int, onIncrement: () -> Unit) {
    Text("Count: $count")
    Button(onClick = onIncrement) { Text("+") }
}
```

### چرا state hoisting؟

1. **Reusability** — composable قابل reuse در contextهای مختلف
2. **Testability** — state را می‌توانید control کنید
3. **Predictability** — state flow یک‌جهته است
4. **Preview** — composable بدون state داخلی preview می‌شود

---

## بخش ۲ — Unidirectional Data Flow (UDF)

UDF یک الگوی data flow است:

```
State → UI → Event → State update → UI update
```

### چرخهٔ UDF

1. **State** — داده فعلی (مثلاً `count = 0`)
2. **UI** — state را نمایش می‌دهد
3. **Event** — user action (مثلاً `onClick`)
4. **State update** — event state را تغییر می‌دهد
5. **Recomposition** — UI دوباره render می‌شود

```kotlin
// UDF pattern
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }

    Counter(
        count = count,                          // state flows down
        onIncrement = { count++ },              // event flows up
        onDecrement = { count-- }
    )
}
```

---

## بخش ۳ — Stateless Composable

یک stateless composable هیچ state داخلی ندارد — همه‌چیز از parameter می‌آید:

```kotlin
@Composable
fun UserCard(name: String, age: Int, onClick: () -> Unit) {
    Card(onClick = onClick) {
        Column {
            Text(name)
            Text("Age: $age")
        }
    }
}
```

مزایا:
- قابل reuse
- قابل preview
- قابل test

---

## بخش ۴ — State Levels

### Level 1 — Local UI State

```kotlin
var isExpanded by remember { mutableStateOf(false) }
```

فقط برای UI محلی — مثل expand/collapse.

### Level 2 — Screen State

```kotlin
var name by remember { mutableStateOf("") }
```

برای یک screen — مثل form input.

### Level 3 — App State

```kotlin
val viewModel: MyViewModel = viewModel()
val uiState by viewModel.uiState.collectAsState()
```

برای data که باید survive configuration change — در ViewModel.

---

## بخش ۵ — remember vs rememberSaveable vs ViewModel

| Type | Use Case | Survives |
|---|---|---|
| `remember` | UI state محلی | recomposition |
| `rememberSaveable` | UI state مهم | process death |
| `ViewModel` | business logic state | configuration change |
| `SavedStateHandle` | ViewModel state | process death |

---

## بخش ۶ — Event Handling

```kotlin
@Composable
fun ButtonWithCallback(onClick: () -> Unit) {
    Button(onClick = onClick) { Text("Click") }
}

// در parent
ButtonWithCallback(onClick = {
    // action
    viewModel.doSomething()
})
```

Events به‌صورت lambda پاس داده می‌شوند — upward flow.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| state در composable پایین‌تر | state hoisting به والد |
| mutable state در parameter | `val` parameter + callback |
| فراموش کردن `remember` | state باید `remember` شود |
| state در ViewModel برای UI محلی | UI state در composable بماند |
| `LaunchedEffect` برای هر event | `onClick` callback استفاده کنید |

---

## بخش ۸ — UDF در عمل

```
User taps button
    ↓
onClick event
    ↓
count++ (state update)
    ↓
Recomposition
    ↓
Text("Count: $count") updated
```

State همیشه source of truth است — UI فقط آن را نمایش می‌دهد.

---

## جمع‌بندی

در این جلسه state hoisting، UDF، stateless composable و state levels را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-53-notes-app-project/` — پروژه اپ Notes
