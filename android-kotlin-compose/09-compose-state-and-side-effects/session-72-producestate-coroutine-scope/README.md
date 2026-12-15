# جلسه ۷۲ — produceState و rememberCoroutineScope

## اهداف یادگیری

- `produceState` را بشناسید — تولید state از coroutine.
- `rememberCoroutineScope` را برای manual coroutines استفاده کنید.
- `produceState` با key برای restart.
- مقایسه `produceState` با `LaunchedEffect`.

## پیش‌نیازها

- جلسهٔ ۷۱ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — produceState چیست؟

`produceState` یک composable است که coroutine را اجرا می‌کند و `State` را تولید می‌کند:

```kotlin
@Composable
fun UserProfile(userId: Int) {
    val user by produceState<User?>(initialValue = null, userId) {
        // این coroutine وقتی userId تغییر کند restart می‌شود
        value = api.getUser(userId)
    }

    when (val u = user) {
        null -> Text("Loading...")
        else -> Text(u.name)
    }
}
```

### چه زمانی استفاده می‌شود؟

- وقتی می‌خواهید state را از async operation تولید کنید
- وقتی می‌خواهید state را با key restart کنید
- وقتی می‌خواهید state را در composable scope نگه دارید

---

## بخش ۲ — produceState با Flow

```kotlin
val data by produceState(initialValue = emptyList()) {
    viewModel.dataFlow.collect { data ->
        value = data
    }
}
```

### با combine

```kotlin
val combined by produceState(initialValue = Pair(null, null)) {
    combine(flow1, flow2) { a, b -> a to b }
        .collect { value = it }
}
```

---

## بخش ۳ — rememberCoroutineScope

`rememberCoroutineScope` یک `CoroutineScope` را در composition نگه می‌دارد — برای manual coroutine launches:

```kotlin
@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }
    val scope = rememberCoroutineScope()

    Button(onClick = {
        scope.launch {
            // این coroutine composition را ترک نمی‌کند
            repeat(10) {
                delay(100)
                count++
            }
        }
    }) {
        Text("Count: $count")
    }
}
```

### produceState vs rememberCoroutineScope

| Feature | produceState | rememberCoroutineScope |
|---|---|---|
| Purpose | Produce state | Manual coroutines |
| State | Returns State | No state |
| Restart | With key | Manual |
| Use case | Async data | User actions |

---

## بخش ۴ — produceState با Error Handling

```kotlin
val result by produceState<Result<Data>>(initialValue = Result.Loading) {
    try {
        value = Result.Success(api.getData())
    } catch (e: Exception) {
        value = Result.Error(e.message)
    }
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| `produceState` برای non-state | فقط برای state production |
| forget `initialValue` | همیشه initial value بدهید |
| `rememberCoroutineScope` برای one-time | `LaunchedEffect` بهتر است |
| heavy work در `produceState` | ViewModel یا repository |
| `produceState` بدون key برای dynamic | key برای restart |

---

## جمع‌بندی

در این جلسه `produceState`، `rememberCoroutineScope`، Flow collection و error handling را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-73-stability-performance/` — Stability و Performance
