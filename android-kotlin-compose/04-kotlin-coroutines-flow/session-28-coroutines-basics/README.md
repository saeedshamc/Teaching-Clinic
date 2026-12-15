# جلسه ۲۸ — Coroutineهای پایه

## اهداف یادگیری

- Coroutine چیست و چرا برای Android مهم است.
- `suspend` function و `suspend` modifier.
- `launch` و `async`/`await` را بشناسید.
- `runBlocking` برای bridge بین blocking و suspend.
- CoroutineScope و lifecycle.

## پیش‌نیازها

- فاز ۲ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Coroutine چیست؟

Coroutine یک توالی از دستورات است که می‌تواند **suspend** شود (متوقف شود) بدون block کردن thread. برخلاف thread که است، coroutine سبک است — هزاران coroutine روی چند thread.

در Kotlin با `kotlinx.coroutines`:

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {   // bridge — منتظر coroutineها می‌ماند
    println("Start")
    launch {
        delay(1000)   // suspend — thread آزاد می‌شود
        println("Done!")
    }
    println("End of main")
}
```

خروجی:
```
Start
End of main
Done!
```

---

## بخش ۲ — suspend Function

```kotlin
suspend fun fetchData(): String {
    delay(1000)   // suspend point — thread آزاد می‌شود
    return "Data"
}

// فقط از coroutine یا suspend function دیگر می‌توان صدا زد
suspend fun processData() {
    val data = fetchData()
    println(data)
}
```

`suspend` یعنی تابع می‌تواند suspend شود — فقط از coroutine context صدا زده می‌شود.

---

## بخش ۳ — launch vs async

### launch — fire and forget

```kotlin
launch {
    delay(1000)
    println("Launched")
}
// Job برمی‌گرداند — نمی‌توانیم نتیجه را بگیریم
```

### async — با نتیجه

```kotlin
val deferred = async {
    delay(1000)
    "Result"
}
val result = deferred.await()   // منتظر نتیجه
println(result)
```

`async` یک `Deferred<T>` برمی‌گرداند — مثل Future/Promise.

---

## بخش ۴ — runBlocking

```kotlin
fun main() = runBlocking {
    // اینجا suspend functions می‌توانند صدا زده شوند
    val result = async { fetchData() }
    println(result.await())
}
```

`runBlocking` thread فعلی را block می‌کند تا coroutineها تمام شوند — فقط برای main/tests، نه در production Android.

---

## بخش ۵ — CoroutineScope

```kotlin
val scope = CoroutineScope(Dispatchers.Default)

scope.launch {
    println("In scope")
}

// scope.cancel() — همهٔ coroutineهای child را cancel می‌کند
```

`CoroutineScope` lifecycle را مدیریت می‌کند — وقتی cancel شود، همهٔ childها cancel می‌شوند (structured concurrency).

---

## بخش ۶ — Job

```kotlin
val job = launch {
    delay(1000)
    println("Done")
}

job.cancel()   // cancel coroutine
job.join()     // منتظر پایان
```

`Job` یک handle به coroutine است — می‌توانیم cancel یا join کنیم.

---

## بخش ۷ — delay vs Thread.sleep

```kotlin
// ❌ Thread.sleep — thread را block می‌کند
delay(1000)    // ✅ suspend — thread آزاد می‌شود برای کار دیگر
```

`delay` suspend function است — thread به pool برمی‌گردد.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `Thread.sleep` در coroutine | `delay()` — suspend است |
| `runBlocking` در Android main thread | `lifecycleScope.launch` یا `viewModelScope.launch` |
| `async` بدون await | `async` lazy است — بدون await اجرا نمی‌شود |
| فراموش کردن scope | همیشه `CoroutineScope` یا `lifecycleScope` |

---

## جمع‌بندی

در این جلسه coroutine، suspend، launch/async، runBlocking و CoroutineScope را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-29-dispatchers/` — Dispatchers
