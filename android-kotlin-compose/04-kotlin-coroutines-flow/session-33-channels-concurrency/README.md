# جلسه ۳۳ — Channel و Concurrency

## اهداف یادگیری

- Channel برای ارتباط بین coroutineها.
- `produce` و `actor` builders.
- Channel capacity و backpressure.
- Fan-out و fan-in patterns.
- Flow برای hot streams.

## پیش‌نیازها

- جلسهٔ ۳۲ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Channel چیست؟

Channel یک صف thread-safe است که coroutineها می‌توانند از آن send/receive کنند:

```kotlin
import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    val channel = Channel<Int>()

    // producer
    val producer = launch {
        for (i in 1..5) {
            channel.send(i)
            delay(100)
        }
        channel.close()
    }

    // consumer
    for (value in channel) {
        println("Received: $value")
    }
    producer.join()
}
```

---

## بخش ۲ — produce Builder

```kotlin
val channel = produce {
    for (i in 1..5) {
        send(i)
        delay(100)
    }
}

for (value in channel) {
    println("Received: $value")
}
```

`produce` یک coroutine می‌سازد که به channel send می‌کند — returns ReceiveChannel.

---

## بخش ۳ — Channel Capacity

```kotlin
// Rendezvous — بدون buffer، sender منتظر receiver می‌ماند
val rendezvous = Channel<Int>()

// Buffered — با buffer
val buffered = Channel<Int>(capacity = 10)

// Conflated — فقط آخرین مقدار را نگه می‌دارد
val conflated = Channel<Int>(Channel.CONFLATED)

// Unlimited — بدون محدودیت
val unlimited = Channel<Int>(Channel.UNLIMITED)
```

Backpressure: وقتی buffer پر است، sender suspend می‌شود تا receiver مقدار بگیرد.

---

## بخش ۴ — Fan-out (یک producer، چند consumer)

```kotlin
val channel = produce {
    for (i in 1..10) send(i)
}

// چند consumer روی یک channel
val consumers = (1..3).map { id ->
    launch {
        for (value in channel) {
            println("Consumer $id got: $value")
        }
    }
}
consumers.forEach { it.join() }
```

هر مقدار فقط به یک consumer می‌رسد — work distribution.

---

## بخش ۵ — Fan-in (چند producer، یک consumer)

```kotlin
fun produceNumbers(start: Int, step: Int) = produce {
    var i = start
    while (true) {
        send(i)
        i += step
        delay(100)
    }
}

val channel = produce {
    // merge دو channel
    coroutineScope {
        val ch1 = produceNumbers(0, 2)
        val ch2 = produceNumbers(1, 2)
        // merge logic
    }
}
```

یا ساده‌تر با `receiveAsFlow` یا manual merge.

---

## بخش ۶ — actor Pattern

```kotlin
sealed class CounterMsg {
    object Inc : CounterMsg()
    object Dec : CounterMsg()
    data class Get(val callback: (Int) -> Unit) : CounterMsg()
}

fun counterActor() = actor<CounterMsg> {
    var count = 0
    for (msg in channel) {
        when (msg) {
            CounterMsg.Inc -> count++
            CounterMsg.Dec -> count--
            is CounterMsg.Get -> msg.callback(count)
        }
    }
}

fun main() = runBlocking {
    val counter = counterActor()
    repeat(10) { counter.send(CounterMsg.Inc) }
    delay(100)
    counter.send(CounterMsg.Get { println("Count: $it") })
    delay(100)
    counter.close()
}
```

Actor یک coroutine است که messageها را به ترتیب پردازش می‌کند — thread-safe state.

---

## بخش ۷ — Channel vs Flow

| Feature | Channel | Flow |
|---|---|---|
| Hot/Cold | Hot (بلافاصله اجرا) | Cold (تا collect) |
| Multiple consumers | بله (fan-out) | خیر (هر collect جدا) |
| Backpressure | بله (buffer) | بله (suspension) |
| Use case | Producer-consumer | Data streams |

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| فراموش کردن `channel.close()` | همیشه close کنید |
| `send` روی closed channel | `isClosedForSend` را چک کنید |
| unlimited buffer برای large data | capacity مناسب انتخاب کنید |
| Channel برای simple stream | Flow ساده‌تر است |

---

## جمع‌بندی

در این جلسه Channel، produce/actor، capacity و fan-out/fan-in را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-34-coroutines-exceptions-testing/` — Exception و تست Coroutine
