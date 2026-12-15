# جلسه ۷۰ — LaunchedEffect

## اهداف یادگیری

- `LaunchedEffect` را بشناسید — اجرای coroutine در composable.
- Key-based restart را درک کنید.
- `LaunchedEffect` با `rememberCoroutineScope` را مقایسه کنید.
- `LaunchedEffect` برای API call و Flow collection استفاده کنید.

## پیش‌نیازها

- جلسهٔ ۶۹ کامل شده باشد.
- Coroutineها را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — LaunchedEffect چیست؟

`LaunchedEffect` یک composable function است که coroutine را در composition scope اجرا می‌کند:

```kotlin
@Composable
fun MyScreen(viewModel: MyViewModel) {
    LaunchedEffect(Unit) {
        // این coroutine وقتی composable وارد composition شود شروع می‌شود
        viewModel.loadData()
    }
}
```

###؟

- وقتی composable وارد composition می‌شود
- وقتی key تغییر می‌کند (restart)
- وقتی composable composition را ترک می‌کند (cancel)

---

## بخش ۲ — Key-Based Restart

```kotlin
var userId by remember { mutableStateOf(1) }

LaunchedEffect(userId) {
    // وقتی userId تغییر کند، coroutine قبلی cancel و جدید شروع می‌شود
    val user = api.getUser(userId)
    // update UI
}
```

### مثال با snapshotFlow

```kotlin
var searchQuery by remember { mutableStateOf("") }

LaunchedEffect(searchQuery) {
    // وقتی query تغییر کند restart
    delay(300)
    results = search(searchQuery)
}
```

---

## بخش ۳ — LaunchedEffect vs rememberCoroutineScope

```kotlin
// LaunchedEffect — automatic lifecycle
LaunchedEffect(key) {
    // auto-cancelled when composable leaves composition
}

// rememberCoroutineScope — manual control
val scope = rememberCoroutineScope()
Button(onClick = {
    scope.launch {
        // manual coroutine — survives recomposition
    }
}) { }
```

| Feature | LaunchedEffect | rememberCoroutineScope |
|---|---|---|
| Start | Automatic | Manual |
| Cancel | Automatic (key change) | Manual |
| Use case | Side effects | User-triggered actions |

---

## بخش ۴ — LaunchedEffect با Flow

```kotlin
LaunchedEffect(Unit) {
    viewModel.dataFlow.collect { data ->
        // update UI state
    }
}
```

### collectLatest برای API calls

```kotlin
LaunchedEffect(searchQuery) {
    searchQueryFlow
        .debounce(300)
        .collectLatest { query ->
            // آخرین query برنده — قبلی cancel می‌شود
            results = search(query)
        }
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `LaunchedEffect` بدون key برای one-time | `LaunchedEffect(Unit)` |
| heavy work در `LaunchedEffect` | `rememberCoroutineScope` یا ViewModel |
| `LaunchedEffect` در loop | استفاده از `while(true)` با `delay` |
| forget `Unit` key | همیشه key مشخص کنید |
| side effect در `remember` | side effect در `LaunchedEffect` |

---

## جمع‌بندی

در این جلسه `LaunchedEffect`، key-based restart، `rememberCoroutineScope` و Flow collection را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-71-disposableeffect/` — DisposableEffect
