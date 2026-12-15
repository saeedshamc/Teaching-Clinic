# جلسه ۳۰ — Structured Concurrency

## اهداف یادگیری

- CoroutineScope و lifecycle را بفهمید.
- `coroutineScope` و `supervisorScope` را بشناسید.
- Cancellation propagation.
- Child-parent relationship.
- الگوهای Android: viewModelScope, lifecycleScope.

## پیش‌نیازها

- جلسهٔ ۲۹ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — CoroutineScope

```kotlin
// هر CoroutineScope یک lifecycle دارد
val scope = CoroutineScope(Dispatchers.Default + Job())

// همهٔ coroutineهای داخل scope به Job parent متصل‌اند
scope.launch { ... }
scope.launch { ... }

// وقتی scope.cancel() شود، همهٔ childها cancel می‌شوند
scope.cancel()
```

---

## بخش ۲ — coroutineScope

```kotlin
suspend fun doWork() = coroutineScope {
    // اینجا suspend function می‌توانیم صدا بزنیم
    val job1 = launch { delay(1000); println("Job1") }
    val job2 = launch { delay(500); println("Job2") }
    // coroutineScope منتظر همهٔ childها می‌ماند
}
```

`coroutineScope` یک scope جدید می‌سازد که:
- به parent coroutine متصل است
- منتظر همهٔ childها می‌ماند (structured concurrency)
- اگر یکی fail شود، بقیه cancel می‌شوند

---

## بخش ۳ — supervisorScope

```kotlin
suspend fun doWork() = supervisorScope {
    val job1 = launch {
        try { throw Exception("Fail") } catch (e: Exception) { println("Caught") }
    }
    val job2 = launch { delay(1000); println("Job2 still runs") }
    // job2 حتی اگر job1 fail شود اجرا می‌شود
}
```

`supervisorScope` مثل `coroutineScope` ولی failure یک child بقیه را cancel نمی‌کند — برای independent tasks.

---

## بخش ۴ — Cancellation

```kotlin
val job = launch {
    repeat(10) { i ->
        delay(500)
        println("Tick $i")
        ensureActive()   // چک کردن cancellation
        // یا isActive
    }
}
delay(1200)
job.cancel()   // coroutine را cancel می‌کند
```

`delay` به‌صورت خودکار cancellation را چک می‌کند — نیازی به `ensureActive` نیست مگر برای loopهای طولانی بدون suspension.

---

## بخش ۵ — Child-Parent Relationship

```kotlin
val parentJob = Job()
val scope = CoroutineScope(Dispatchers.Default + parentJob)

val child1 = scope.launch { ... }
val child2 = scope.launch { ... }

// child1 و child2 به parentJob متصل‌اند
// parentJob.cancel() → child1 و child2 cancel می‌شوند
// child1.cancel() → فقط child1 cancel می‌شود
```

---

## بخش ۶ — الگوهای Android

```kotlin
// ViewModel
class MyViewModel : ViewModel() {
    fun loadData() {
        viewModelScope.launch {   // Main dispatcher + ViewModel lifecycle
            val data = withContext(Dispatchers.IO) { fetchData() }
            _uiState.value = data
        }
        // وقتی ViewModel clear شود، viewModelScope cancel می‌شود
    }
}

// Activity/Fragment
class MyActivity : AppCompatActivity() {
    override fun onCreate(...) {
        lifecycleScope.launch {   // Main dispatcher + Activity lifecycle
            // UI work
        }
    }
}
```

`viewModelScope` و `lifecycleScope` structured concurrency را برای شما مدیریت می‌کنند.

---

## بخش ۷ — async و Cancellation

```kotlin
val deferred = async {
    try {
        delay(5000)
        "Result"
    } catch (e: CancellationException) {
        "Cancelled"
    }
}
deferred.cancel()
val result = deferred.await()   // "Cancelled"
```

`await` روی cancelled deferred `CancellationException` می‌دهد.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `GlobalScope.launch` | `viewModelScope` یا `lifecycleScope` |
| `coroutineScope` برای independent tasks | `supervisorScope` |
| فراموش کردن join/await | coroutineScope خودکار منتظر می‌ماند |
| catch کردن CancellationException | همیشه rethrow کنید |

---

## جمع‌بندی

در این جلسه CoroutineScope، coroutineScope/supervisorScope، cancellation و structured concurrency را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-31-flow-basics/` — Flow
