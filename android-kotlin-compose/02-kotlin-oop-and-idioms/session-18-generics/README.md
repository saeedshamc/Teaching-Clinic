# جلسه ۱۸ — Generics

## اهداف یادگیری

- Generic class و function را بشناسید.
- `out` (covariance) و `in` (contravariance) را بفهمید.
- `where` clause برای multiple bounds.
-_star projection_ (`*`) را ببینید.
- چرا Generics در Kotlin مهم است (type safety بدون cast).

## پیش‌نیازها

- جلسهٔ ۱۷ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Generic Class

```kotlin
class Box<T>(val item: T) {
    fun get(): T = item
    fun <R> map(transform: (T) -> R): Box<R> = Box(transform(item))
}

val intBox = Box(42)
val strBox = Box("hello")
val doubleBox = intBox.map { it * 2.0 }   // Box<Double>
```

بدون generic باید `Any` استفاده می‌کردیم و cast لازم بود:

```kotlin
// بدون generic — ناامن
class OldBox(val item: Any) { ... }
val x = oldBox.item as Int   // ممکن است ClassCastException
```

---

## بخش 2 — Generic Function

```kotlin
fun <T> identity(item: T): T = item
fun <T> List<T>.second(): T = this[1]   // extension با generic

val result = identity("hello")   // String
val num = identity(42)           // Int
```

### Multiple Type Parameters

```kotlin
fun <K, V> mapOf(vararg pairs: Pair<K, V>): Map<K, V> { ... }
class PairBox<A, B>(val first: A, val second: B)
```

---

## بخش 3 — Bounded Generics (where)

```kotlin
fun <T : Number> doubleIt(x: T): Double = x.toDouble() * 2
// T باید subtype از Number باشد — Int, Double, Float

doubleIt(5)       // OK — Int is Number
doubleIt(3.14)    // OK
// doubleIt("x")  // ❌ compile error
```

### Multiple Bounds

```kotlin
interface Named { val name: String }
interface Aged { val age: Int }

fun <T> printInfo(person: T) where T : Named, T : Aged {
    println("${person.name} is ${person.age}")
}
```

---

## بخش 4 — Variance: out و in

### out (Covariance) — T فقط در return

```kotlin
interface Producer<out T> {
    fun produce(): T
}

class StringProducer : Producer<String> {
    override fun produce() = "Hello"
}

// Producer<String> subtype از Producer<Any>
val p: Producer<Any> = StringProducer()
```

`out T` یعنی T فقط "تولید" می‌شود (return) — نمی‌توانیم T را به‌عنوان پارامتر بگیریم.

### in (Contravariance) — T فقط در parameter

```kotlin
interface Consumer<in T> {
    fun consume(item: T)
}

class AnyConsumer : Consumer<Any> {
    override fun consume(item: Any) = println(item)
}

// Consumer<Any> subtype از Consumer<String>
val c: Consumer<String> = AnyConsumer()
```

`in T` یعنی T فقط "مصرف" می‌شود (parameter) — نمی‌توانیم T را return کنیم.

### Invariant (پیش‌فرض)

```kotlin
class Box<T>(val item: T) { ... }
// Box<String> و Box<Any> کاملاً جدا هستند — نه subtype نه supertype
```

---

## بخش 5 — Star Projection

وقتی نوع دقیق را نمی‌دانیم:

```kotlin
fun printSize(list: List<*>) {
    println("Size: ${list.size}")
}

printSize(listOf(1, 2, 3))       // List<Int>
printSize(listOf("a", "b"))      // List<String>
```

`List<*>` معادل `List<out Any?>` — می‌توانیم بخوانیم ولی نمی‌توانیم بنویسیم.

---

## بخش 6 — reified (inline)

```kotlin
inline fun <reified T> Any?.isInstanceOf(): Boolean = this is T

val x: Any = "hello"
println(x.isInstanceOf<String>())  // true
println(x.isInstanceOf<Int>())     // false
```

`reified` به ما اجازه می‌دهد type check در runtime انجام دهیم (معمولاً erased است).

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `List<Any>` برای هر نوع | `List<*>` برای unknown type |
| covariance برای mutable | `MutableList` invariant است |
| `as T` بدون reified | `reified` در inline function |
| type erasure فراموش | در runtime نمی‌توانیم `T::class` را ببینیم مگر reified |

---

## جمع‌بندی

در این جلسه generic class/function، bounds، variance (out/in) و star projection را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-19-extension-functions/` — Extension Functions
