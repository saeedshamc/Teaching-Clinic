# جلسه ۶۹ — snapshotFlow

## اهداف یادگیری

- `snapshotFlow` را بشناسید — تبدیل Compose state به Flow.
- `LaunchedEffect` با `snapshotFlow` را استفاده کنید.
- Flow operators (`debounce`, `distinctUntilChanged`, `filter`) را با snapshotFlow ترکیب کنید.
- Search با debounce را پیاده کنید.
- `collectLatest` vs `collect` را درک کنید.

## پیش‌نیازها

- جلسهٔ ۶۸ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — snapshotFlow چیست؟

`snapshotFlow` یک Compose state را به Flow تبدیل می‌کند — وقتی state تغییر کند emit می‌کند:

```kotlin
val searchQuery by remember { mutableStateOf("") }

LaunchedEffect(Unit) {
    snapshotFlow { searchQuery }
        .collect { query ->
            println("Query changed: $query")
        }
}
```

### چه زمانی emit می‌کند؟

- وقتی state در `snapshotFlow { }` block تغییر کند
- فقط وقتی مقدار واقعاً تغییر کند (نه در هر recomposition)

---

## بخش ۲ — Search با Debounce

```kotlin
var searchQuery by remember { mutableStateOf("") }
var results by remember { mutableStateOf<List<String>>(emptyList()) }

LaunchedEffect(Unit) {
    snapshotFlow { searchQuery }
        .debounce(300)           // 300ms صبر
        .distinctUntilChanged()  // فقط وقتی واقعاً تغییر کند
        .filter { it.isNotBlank() }
        .collectLatest { query ->
            // search with query — آخرین query برنده می‌شود
            results = search(query)
        }
}
```

### collectLatest vs collect

```kotlin
// collectLatest — اگر emission جدید بیاید، قبلی را cancel می‌کند
.collectLatest { query ->
    delay(1000)   // slow operation
    results = search(query)   // اگر query جدید بیاید، این cancel می‌شود
}

// collect — همهٔ emissions را sequential پردازش می‌کند
.collect { query ->
    delay(1000)
    results = search(query)   // همه صبر می‌کنند
}
```

---

## بخش ۳ — combine برای چند States

```kotlin
val query by remember { mutableStateOf("") }
val category by remember { mutableStateOf("All") }

LaunchedEffect(Unit) {
    combine(
        snapshotFlow { query },
        snapshotFlow { category }
    ) { q, c -> Pair(q, c) }
        .debounce(300)
        .collectLatest { (q, c) ->
            results = search(q, c)
        }
}
```

---

## بخش ۴ — snapshotFlow با Complex State

```kotlin
val user by remember { mutableStateOf(User("Ali", 30)) }

LaunchedEffect(Unit) {
    snapshotFlow { user.name }
        .collect { name ->
            println("Name changed: $name")
        }
}
```

یا برای چند field:

```kotlin
snapshotFlow { user.name to user.age }
    .collect { (name, age) -> }
```

---

## بخش ۵ — Flow Operators با snapshotFlow

| Operator | کاربرد |
|---|---|
| `debounce(ms)` | صبر برای توقف تغییرات |
| `distinctUntilChanged()` | فقط وقتی واقعاً تغییر کند |
| `filter { }` | فیلتر emissions |
| `map { }` | transform emissions |
| `combine` | چند flows را ترکیب کنید |
| `collectLatest` | آخرین emission برنده |
| `drop(n)` | n emission اول را نادیده بگیرید |
| `take(n)` | n emission بعد را بگیرید |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `snapshotFlow` بدون `LaunchedEffect` | در `LaunchedEffect` یا `rememberCoroutineScope` |
| `collect` برای search | `collectLatest` برای cancel کردن قبلی |
| فراموش کردن `debounce` | برای search همیشه debounce |
| `snapshotFlow` برای non-state | فقط برای Compose state |
| infinite loop | `distinctUntilChanged` اضافه کنید |

---

## جمع‌بندی

در این جلسه `snapshotFlow`، `debounce`، `collectLatest`، `combine` و search with debounce را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-70-launchedeffect/` — LaunchedEffect
