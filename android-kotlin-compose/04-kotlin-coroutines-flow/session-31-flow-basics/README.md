# جلسه ۳۱ — Flow

## اهداف یادگیری

- Flow چیست و چرا برای stream داده استفاده می‌شود.
- `flow { }` builder و emit.
- `collect` برای دریافت مقادیر.
- Cold flow و lifecycle.
- map/filter روی Flow.

## پیش‌نیازها

- جلسهٔ ۳۰ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Flow چیست؟

Flow یک stream از مقادیر است که **به‌تدریج** emit می‌شود — مثل Sequence ولی asynchronous و cold.

```kotlin
import kotlinx.coroutines.flow.*

fun simpleFlow(): Flow<Int> = flow {
    emit(1)
    emit(2)
    emit(3)
}

fun main() = runBlocking {
    simpleFlow().collect { value ->
        println("Got: $value")
    }
}
```

خروجی:
```
Got: 1
Got: 2
Got: 3
```

---

## بخش ۲ — Cold Flow

Flow **cold** است — تا وقتی collect نشود اجرا نمی‌شود:

```kotlin
val flow = flow {
    println("Flow started")
    emit(1)
    emit(2)
}

// هنوز چیزی چاپ نشده — flow cold است
println("Before collect")
flow.collect { println(it) }
// "Flow started" حالا چاپ می‌شود
```

هر بار collect → flow از اول اجرا می‌شود.

---

## بخش ۳ — emit و collect

```kotlin
fun counter(): Flow<Int> = flow {
    for (i in 1..5) {
        emit(i)
        delay(100)
    }
}

fun main() = runBlocking {
    counter().collect { value ->
        println("Count: $value")
    }
}
```

`emit` مقدار را به collector می‌فرستد — suspend function است.

---

## بخش ۴ — Operators روی Flow

```kotlin
val result = flow {
    emit(1); emit(2); emit(3); emit(4); emit(5)
}
    .map { it * 2 }          // [2,4,6,8,10]
    .filter { it > 4 }       // [6,8,10]
    .collect { println(it) }
```

Operators مثل collections ولی روی stream — lazy.

---

## بخش ۵ — Flow Builders

### flowOf — مقادیر ثابت

```kotlin
val flow = flowOf(1, 2, 3)
```

### asFlow — تبدیل collection به Flow

```kotlin
val list = listOf(1, 2, 3)
val flow = list.asFlow()
```

### channelFlow — برای producer-consumer

```kotlin
val flow = channelFlow {
    send(1)
    send(2)
    send(3)
}
```

---

## بخش ۶ — Exception Handling در Flow

```kotlin
flow {
    emit(1)
    throw RuntimeException("Error")
    emit(2)
}
    .catch { e ->
        println("Caught: ${e.message}")
        emit(-1)   // recovery value
    }
    .collect { println(it) }
```

`catch` خطاهای upstream را می‌گیرد.

---

## بخش ۷ — Flow در Android

```kotlin
// در ViewModel
fun loadData() {
    viewModelScope.launch {
        repository.dataFlow
            .map { it.toUiModel() }
            .collect { _uiState.value = it }
    }
}
```

Flow برای streams داده — Room queries، network responses، sensor data.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `flow { }` برای یک مقدار | `flowOf(value)` یا `asFlow()` |
| collect در thread اشتباه | `flowOn(Dispatchers.IO)` برای upstream |
| فراموش کردن cancellation | collect در coroutine scope |
| throw در downstream | `catch` قبل از collect |

---

## جمع‌بندی

در این جلسه Flow، cold flow، emit/collect، operators و exception handling را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-32-stateflow-sharedflow/` — StateFlow و SharedFlow
