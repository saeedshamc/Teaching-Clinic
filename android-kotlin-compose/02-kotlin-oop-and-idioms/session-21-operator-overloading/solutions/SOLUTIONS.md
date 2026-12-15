# راه‌حل تمرین‌های جلسه ۲۱

## آسان

```kotlin
data class Point(val x: Int, val y: Int) {
    operator fun plus(o: Point) = Point(x + o.x, y + o.y)
    operator fun minus(o: Point) = Point(x - o.x, y - o.y)
}
class Grid(private val data: Array<IntArray>) {
    operator fun get(r: Int, c: Int) = data[r][c]
}
class Multiplier(val f: Int) { operator fun invoke(x: Int) = x * f }
```

## متوسط

```kotlin
data class Money(val amount: Int) : Comparable<Money> {
    override fun compareTo(other: Money) = amount.compareTo(other.amount)
}
class Deck(val cards: List<String>) {
    operator fun iterator() = cards.iterator()
}
```

## سخت

```kotlin
class Range(val s: Int, val e: Int) {
    operator fun contains(v: Int) = v in s..e
}
class CustomTriple(val a: Int, val b: Int, val c: Int) {
    operator fun component1() = a
    operator fun component2() = b
    operator fun component3() = c
}
```
