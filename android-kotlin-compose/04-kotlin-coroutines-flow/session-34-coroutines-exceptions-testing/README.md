# جلسه ۳۴ — Exception Handling و تست Coroutine

## اهداف یادگیری

- Exception handling در coroutineها.
- `CoroutineExceptionHandler`.
- `supervisorScope` برای independent failures.
- `runTest` برای تست coroutineها.
- `TestDispatcher` و virtual time.

## پیش‌نیازها

- جلسهٔ ۳۳ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Exception در Coroutine

```kotlin
val job = launch {
    try {
        throw RuntimeException("Error")
    } catch (e: Exception) {
        println("Caught: ${e.message}")
    }
}
```

اما اگر exception در `launch` بدون catch باشد:

```kotlin
val job = launch {
    throw RuntimeException("Uncaught")   // کل scope crash می‌کند!
}
```

برای `async`:

```kotlin
val deferred = async {
    throw RuntimeException("Error")
}
deferred.await()   // exception اینجا throw می‌شود
```

---

## بخش ۲ — CoroutineExceptionHandler

```kotlin
val handler = CoroutineExceptionHandler { _, exception ->
    println("Caught: ${exception.message}")
}

val scope = CoroutineScope(Dispatchers.Default + handler)

scope.launch {
    throw RuntimeException("Error")   // handler می‌گیرد
}
```

`CoroutineExceptionHandler` برای uncaught exceptions در root coroutineها.

---

## بخش ۳ — supervisorScope برای Independent Failures

```kotlin
supervisorScope {
    launch { throw Exception("Task1 failed") }   // فقط این fail می‌شود
    launch { delay(1000); println("Task2 still runs") }
}
```

`supervisorScope` failure یک child را به بقیه propagate نمی‌کند.

---

## بخش ۴ — runTest برای تست

```kotlin
import kotlinx.coroutines.test.*

@Test
fun testCoroutine() = runTest {
    val result = fetchData()
    assertEquals("Data", result)
}
```

`runTest` یک TestScope می‌سازد که:
- virtual time دارد — `delay` فوراً رد می‌شود
- coroutineها را manage می‌کند
- deterministic است

---

## بخش ۵ — TestDispatcher

```kotlin
@Test
fun testWithDispatcher() = runTest {
    val dispatcher = StandardTestDispatcher(testScheduler)
    val job = launch(dispatcher) {
        delay(1000)
        println("Done")
    }
    advanceTimeBy(1000)   // virtual time — delay رد می‌شود
    job.join()
}
```

`StandardTestDispatcher` برای کنترل زمان در تست.

---

## بخش ۶ — advanceTimeBy و advanceUntilIdle

```kotlin
@Test
fun testDelays() = runTest {
    val job = launch {
        delay(1000)
        println("After 1s")
    }
    advanceTimeBy(500)   // نصف زمان
    // println هنوز اجرا نشده
    advanceTimeBy(500)   // بقیه
    job.join()
    // println اجرا شد
}
```

---

## بخش ۷ — Testing Flow

```kotlin
@Test
fun testFlow() = runTest {
    val flow = flow {
        emit(1); emit(2); emit(3)
    }
    val result = flow.toList()
    assertEquals(listOf(1, 2, 3), result)
}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `runBlocking` در تست | `runTest` — virtual time |
| `delay` در تست واقعی | `advanceTimeBy` یا `advanceUntilIdle` |
| exception در launch بدون handler | `CoroutineExceptionHandler` یا try/catch |
| `async` بدون await در تست | `await` را صدا بزنید |

---

## جمع‌بندی

در این جلسه exception handling، CoroutineExceptionHandler، supervisorScope و runTest را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-35-download-manager-project/` — پروژه Download Manager
