# جلسه ۲۱ — Operator Overloading

## اهداف یادگیری

- Operator convention functions را بشناسید (`plus`, `minus`, `get`, `set`, `invoke`, `compareTo` و...).
- `componentN` برای destructuring.
- `iterator` برای for loop.
- `rangeTo` برای `..` operator.
- چه زمانی operator overloading مفید است و چه زمانی نه.

## پیش‌نیازها

- جلسهٔ ۲۰ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Arithmetic Operators

```kotlin
data class Vector(val x: Double, val y: Double) {
    operator fun plus(other: Vector) = Vector(x + other.x, y + other.y)
    operator fun minus(other: Vector) = Vector(x - other.x, y - other.y)
    operator fun times(scalar: Double) = Vector(x * scalar, y * scalar)
    operator fun unaryMinus() = Vector(-x, -y)
}

val v1 = Vector(1.0, 2.0)
val v2 = Vector(3.0, 4.0)
println(v1 + v2)   // Vector(4.0, 6.0)
println(v1 - v2)   // Vector(-2.0, -2.0)
println(v1 * 2.0)  // Vector(2.0, 4.0)
println(-v1)       // Vector(-1.0, -2.0)
```

Operator convention names:
- `a + b` → `a.plus(b)`
- `a - b` → `a.minus(b)`
- `a * b` → `a.times(b)`
- `a / b` → `a.div(b)`
- `a % b` → `a.rem(b)`
- `-a` → `a.unaryMinus()`
- `+a` → `a.unaryPlus()`
- `!a` → `a.not()`

---

## بخش ۲ — Comparison

```kotlin
data class Money(val amount: Int) : Comparable<Money> {
    override fun compareTo(other: Money): Int = amount.compareTo(other.amount)
    operator fun compareTo(other: Int): Int = amount.compareTo(other)
}

val m1 = Money(100)
val m2 = Money(200)
println(m1 < m2)    // true — compareTo < 0
println(m1 > m2)    // false
println(m1 == m2)   // false — data class equals
```

`compareTo` باید `Comparable` را implement کند.

---

## بخش ۳ — Get و Set

```kotlin
class Matrix(private val data: Array<IntArray>) {
    operator fun get(row: Int, col: Int) = data[row][col]
    operator fun set(row: Int, col: Int, value: Int) {
        data[row][col] = value
    }
}

val m = Matrix(arrayOf(intArrayOf(1, 2), intArrayOf(3, 4)))
println(m[0, 1])   // 2
m[1, 0] = 10
println(m[1, 0])   // 10
```

---

## بخش ۴ — Invoke

```kotlin
class Multiplier(private val factor: Int) {
    operator fun invoke(x: Int) = x * factor
}

val double = Multiplier(2)
println(double(5))   // 10 — مثل تابع صدا زده می‌شود
```

---

## بخش ۵ — Iterator و RangeTo

```kotlin
class Deck(private val cards: List<String>) {
    operator fun iterator() = cards.iterator()
}

val deck = Deck(listOf("A", "K", "Q"))
for (card in deck) {   // for loop کار می‌کند چون iterator دارد
    println(card)
}
```

```kotlin
class Version(val major: Int, val minor: Int) : Comparable<Version> {
    override fun compareTo(other: Version) =
        compareValuesBy(this, other, { it.major }, { it.minor })
}
```

---

## بخش ۶ — ComponentN برای Destructuring

```kotlin
data class Point(val x: Int, val y: Int)   // خودکار component1, component2

// یا دستی:
class CustomPoint(val a: Int, val b: Int, val c: Int) {
    operator fun component1() = a
    operator fun component2() = b
    operator fun component3() = c
}

val (x, y) = Point(1, 2)
val (a, b, c) = CustomPoint(1, 2, 3)
```

---

## بخش ۷ — In

```kotlin
operator fun contains(item: T): Boolean   // `item in collection`
class Range(val start: Int, val end: Int) {
    operator fun contains(value: Int) = value in start..end
}

val range = Range(1, 10)
println(5 in range)   // true
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `operator` بدون convention name | نام دقیق: plus, minus, get, set... |
| `compareTo` بدون Comparable | `Comparable<T>` را implement کنید |
| operator برای complex logic | operator برای syntax sugar — منطق را ساده نگه دارید |
| `componentN` بیش از حد | فقط برای destructuring معنادار |

---

## جمع‌بندی

در این جلسه operator overloading برای arithmetic، comparison، get/set، invoke، iterator و componentN را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-22-oop-domain-project/` — پروژه دامنه بانکی
