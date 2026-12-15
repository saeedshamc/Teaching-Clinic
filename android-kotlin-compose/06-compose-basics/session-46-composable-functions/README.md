# جلسه ۴۶ — Composable Function و Recomposition

## اهداف یادگیری

- `@Composable` چیست و چگونه کار می‌کند.
- Recomposition را بفهمید — چه زمانی و چرا اتفاق می‌افتد.
- Composable functionها را بنویسید و با هم ترکیب کنید.
- Compose compiler و code generation را درک کنید.
- Conditional composition را بشناسید.

## پیش‌نیازها

- جلسهٔ ۴۵ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Composable Function چیست؟

یک Composable function یک Kotlin function است که با `@Composable` علامت‌گذاری شده و UI را توصیف می‌کند:

```kotlin
@Composable
fun Greeting(name: String) {
    Text("Hello, $name!")
}
```

### قواعد Composable

1. نام با حرف بزرگ شروع می‌شود (مثل `Greeting` نه `greeting`)
2. می‌تواند composableهای دیگر را صدا بزند
3. می‌تواند parameter بگیرد — از هر type
4. نمی‌تواند lifecycle methods یا Android framework methods را صدا بزند (مثل `findViewById`)
5. می‌تواند `suspend` نباشد — برای coroutine از `LaunchedEffect` استفاده کنید

### Compose Compiler

Compose Compiler یک Kotlin compiler plugin است که `@Composable` functions را به کد قابل اجرا تبدیل می‌کند. این کار در compile time انجام می‌شود — runtime overhead ندارد.

---

## بخش ۲ — صدا زدن Composableها

```kotlin
@Composable
fun Parent() {
    Child1()
    Child2()
    Child3()
}

@Composable
fun Child1() { Text("Child 1") }
@Composable
fun Child2() { Text("Child 2") }
@Composable
fun Child3() { Text("Child 3") }
```

Composableها را می‌توانید از هر composable دیگری صدا بزنید — tree می‌سازند.

---

## بخش ۳ — Recomposition

وقتی state تغییر می‌کند، Compose فقط composableهایی را که به آن state وابسته‌اند دوباره render می‌کند:

```kotlin
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }

    Column {
        Text("Count: $count")   // این recompose می‌شود
        Text("Static text")    // این recompose نمی‌شود
        Button(onClick = { count++ }) { Text("Increment") }
    }
}
```

### Recomposition triggers

- `State` object تغییر کند
- `mutableStateOf` مقدار جدید بگیرد
- `StateFlow` مقدار جدید emit کند

### Skipping recomposition

اگر parameterهای یک composable تغییر نکرده باشند، Compose آن را skip می‌کند — این به‌خاطر stability است.

---

## بخش ۴ — Conditional Composition

```kotlin
@Composable
fun StatusBadge(isOnline: Boolean) {
    if (isOnline) {
        Text("Online", color = Color.Green)
    } else {
        Text("Offline", color = Color.Gray)
    }
}
```

یا با `when`:

```kotlin
@Composable
fun StatusText(status: Status) {
    when (status) {
        Status.LOADING -> CircularProgressIndicator()
        Status.SUCCESS -> Text("Done")
        Status.ERROR -> Text("Error")
    }
}
```

---

## بخش ۵ — Composable با Parameter

```kotlin
@Composable
fun UserCard(
    name: String,
    age: Int,
    isActive: Boolean,
    onClick: () -> Unit
) {
    Card(onClick = onClick) {
        Column {
            Text(name, style = MaterialTheme.typography.titleMedium)
            Text("Age: $age", style = MaterialTheme.typography.bodySmall)
            if (isActive) {
                Text("Active", color = Color.Green)
            }
        }
    }
}
```

---

## بخش ۶ — CompositionLocal (مرور سریع)

`CompositionLocal` راهی برای pass کردن data بدون parameter دادن به همهٔ composableها:

```kotlin
val LocalUserName = compositionLocalOf { "Guest" }

@Composable
fun App() {
    CompositionLocalProvider(LocalUserName provides "Ali") {
        MyScreen()
    }
}

@Composable
fun MyScreen() {
    val name = LocalUserName.current
    Text("Hello $name")
}
```

جزئیات بیشتر در فازهای بعد.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| نام composable با حرف کوچک | با حرف بزرگ شروع کنید |
| composable خارج از composable صدا زدن | فقط از composable دیگر صدا بزنید |
| `remember` در non-composable | فقط در composable context |
| side effect مستقیم در composable | از `LaunchedEffect` یا `DisposableEffect` |
| parameterهای زیاد | state hoisting را در نظر بگیرید |

---

## بخش ۸ — Recomposition Visualization

```
State change → Recompose affected composables only

Parent
├── Child1 (unchanged — skip)
├── Child2 (changed — recompose)
└── Child3 (unchanged — skip)
```

برای دیدن recomposition در عمل:

- Layout Inspector → recomposition count
- `@Stable` annotation برای classes
- `derivedStateOf` برای computed values

---

## جمع‌بندی

در این جلسه `@Composable`، recomposition، conditional composition و CompositionLocal را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-47-remember-and-state/` — State و remember
