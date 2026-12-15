# جلسه ۲۹ — Dispatchers

## اهداف یادگیری

- چهار Dispatcher اصلی را بشناسید: Main, Default, IO, Unconfined.
- `withContext` برای تغییر dispatcher.
- چه کاری روی کدام dispatcher انجام شود.
- Dispatcher در Android (Main برای UI، IO برای network/disk).

## پیش‌نیازها

- جلسهٔ ۲۸ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — چهار Dispatcher

### Dispatchers.Main

```kotlin
// فقط در Android — main thread
// برای UI updates
Dispatchers.Main
```

در Kotlin/JVM (بدون Android) وجود ندارد — نیاز به `kotlinx-coroutines-swing` یا Android.

### Dispatchers.Default

```kotlin
// CPU-bound tasks — محاسبات سنگین
// thread pool به اندازه CPU cores
Dispatchers.Default
```

### Dispatchers.IO

```kotlin
// I/O-bound tasks — network, disk, database
// thread pool بزرگ‌تر (64 thread)
Dispatchers.IO
```

### Dispatchers.Unconfined

```kotlin
// بدون dispatcher — در thread فعلی اجرا می‌شود تا اولین suspension
// خطرناک — برای special cases
Dispatchers.Unconfined
```

---

## بخش ۲ — withContext

برای تغییر dispatcher در وسط coroutine:

```kotlin
suspend fun loadData(): String {
    // روی Default یا IO
    return withContext(Dispatchers.IO) {
        // network call
        delay(1000)
        "Data"
    }
    // بعد از withContext به dispatcher قبلی برمی‌گردد
}
```

`withContext` coroutine را suspend می‌کند، به dispatcher جدید می‌رود، کار را انجام می‌دهد و برمی‌گردد.

---

## بخش ۳ — الگوی Android

```kotlin
// در ViewModel
viewModelScope.launch {   // Main dispatcher — برای UI
    val data = withContext(Dispatchers.IO) {
        repository.fetchData()   // network call روی IO
    }
    _uiState.value = data        // update UI روی Main
}
```

قانون:
- **Main**: UI updates, lifecycle
- **IO**: network, database, file I/O
- **Default**: CPU-heavy computation, sorting, parsing

---

## بخش ۴ — CoroutineContext

```kotlin
// ساخت scope با dispatcher
val scope = CoroutineScope(Dispatchers.Default + Job())

// ترکیب dispatcher و job
val job = Job()
val scope2 = CoroutineScope(Dispatchers.IO + job)

// launch با dispatcher خاص
scope.launch(Dispatchers.Main) { ... }
scope.launch(Dispatchers.IO) { ... }
```

`CoroutineContext` ترکیبی از elements است — dispatcher، job، name و...

---

## بخش ۵ — measureTimeMillis با Dispatcher

```kotlin
val start = System.currentTimeMillis()
withContext(Dispatchers.Default) {
    // CPU work
    repeat(1000000) { }
}
println("Took: ${System.currentTimeMillis() - start}ms")
```

---

## بخش ۶ — Dispatchers در عمل

```kotlin
fun main() = runBlocking {
    // parallel on Default
    val jobs = (1..4).map { i ->
        launch(Dispatchers.Default) {
            val threadName = Thread.currentThread().name
            println("Task $i on $threadName")
            delay(500)
        }
    }
    jobs.forEach { it.join() }
}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `Dispatchers.Main` در Kotlin/JVM | فقط در Android یا با Swing |
| network call روی Main | `withContext(Dispatchers.IO)` |
| heavy computation روی Main | `withContext(Dispatchers.Default)` |
| `GlobalScope.launch` بدون dispatcher | همیشه dispatcher مشخص کنید |

---

## جمع‌بندی

در این جلسه Dispatchers، withContext و CoroutineContext را یاد گرفتید — کلید استفادهٔ صحیح از coroutineها.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-30-structured-concurrency/` — Structured Concurrency
