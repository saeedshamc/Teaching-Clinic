# جلسه ۲۵ — Sequence

## اهداف یادگیری

- تفاوت Iterable و Sequence را بفهمید.
- `asSequence()` برای lazy evaluation.
- Terminal vs Intermediate operations.
- Performance برای کالکشن‌های بزرگ.
- Sequence generators (`generateSequence`, `sequence`).

## پیش‌نیازها

- جلسهٔ ۲۴ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — Iterable vs Sequence

```kotlin
val nums = listOf(1, 2, 3, 4, 5)

// Iterable — eager: هر operation یک لیست جدید می‌سازد
val result1 = nums.filter { it % 2 == 0 }   // [2, 4] — لیست جدید
                   .map { it * 10 }          // [20, 40] — لیست جدید

// Sequence — lazy: فقط وقتی terminal operation صدا زده شود محاسبه می‌شود
val seq = nums.asSequence()
    .filter { it % 2 == 0 }
    .map { it * 10 }
    .toList()   // [20, 40] — terminal operation
```

برای لیست‌های کوچک فرقی ندارد؛ برای بزرگ‌ها Sequence memory-efficient است.

---

## بخش ۲ — Intermediate vs Terminal

### Intermediate (lazy —_sequence برمی‌گردانند_)

```kotlin
filter, map, take, drop, sortedBy, distinct, zip
```

این‌ها بلافاصله اجرا نمی‌شوند — فقط وقتی terminal operation صدا زده شود.

### Terminal (eager — نتیجه برمی‌گردانند)

```kotlin
toList, toSet, first, last, count, sum, forEach, any, all, none, maxOrNull
```

این‌ها sequence را به نتیجه تبدیل می‌کنند.

```kotlin
val seq = nums.asSequence()
    .filter { it % 2 == 0 }   // lazy — هنوز اجرا نشده
    .map { it * 10 }          // lazy
    .toList()                 // terminal — حالا محاسبه می‌شود
```

---

## بخش ۳ — Sequence Generators

### generateSequence — تولید بی‌نهایت/محدود

```kotlin
// Fibonacci با generateSequence
fun fibonacci(): Sequence<Long> = generateSequence(0L to 1L) { (a, b) ->
    b to (a + b)
}.map { it.first }

val fib = fibonacci().take(10).toList()
println(fib)   // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### sequence — coroutine-based (Kotlin 1.3+)

```kotlin
val seq = sequence {
    yield(1)
    yield(2)
    yieldAll(listOf(3, 4, 5))
}
println(seq.toList())   // [1, 2, 3, 4, 5]
```

---

## بخش ۴ — Performance Comparison

```kotlin
// Slow — 3 intermediate lists برای 1M items
val slow = (1..1000000)
    .filter { it % 2 == 0 }
    .map { it * it }
    .take(10)
    .toList()

// Fast — sequence, lazy evaluation
val fast = (1..1000000)
    .asSequence()
    .filter { it % 2 == 0 }
    .map { it * it }
    .take(10)
    .toList()
```

`take(10)` در sequence بعد از ۱۰ آیتم متوقف می‌شود — بقیه محاسبه نمی‌شوند.

---

## بخش ۵ — Sequence Operations

```kotlin
val seq = listOf(1, 2, 3, 4, 5).asSequence()

seq.filter { it > 2 }        // Sequence<Int>
seq.map { it * 2 }           // Sequence<Int>
seq.sorted()                 // Sequence<Int> — sorted نیاز به لیست دارد
seq.distinct()               // Sequence<Int>
seq.take(3)                  // Sequence<Int>
seq.drop(2)                  // Sequence<Int>
seq.zip(other)               // Sequence<Pair>
seq.flatMap { listOf(it) }   // Sequence<Int>
```

---

## بخش ۶ — ConstrainOnce

```kotlin
val seq = nums.asSequence()
    .filter { it % 2 == 0 }
    .constrainOnce()   // فقط یک بار iterate می‌شود

// seq.toList()   // OK
// seq.toList()   // ❌ IllegalStateException — already consumed
```

مفید برای اطمینان از single-use.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `asSequence()` برای لیست کوچک | برای لیست کوچک Iterable کافی است |
| terminal operation در وسط | terminal آخر chain را بگذارید |
| `sorted()` روی infinite sequence | sorted نیاز به همهٔ آیتم‌ها دارد — infinite hang می‌کند |
| iterate دو بار | `constrainOnce()` یا `.toList()` یک بار |

---

## جمع‌بندی

در این جلسه Sequence، lazy evaluation، generators و performance را یاد گرفتید.

**جلسهٔ بعد:** `03-kotlin-collections-functional/session-26-functional-idioms/` — Idiomهای تابعی
