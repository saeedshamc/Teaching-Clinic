data class Vector(val x: Double, val y: Double) {
    operator fun plus(other: Vector) = Vector(x + other.x, y + other.y)
    operator fun minus(other: Vector) = Vector(x - other.x, y - other.y)
    operator fun times(scalar: Double) = Vector(x * scalar, y * scalar)
    operator fun unaryMinus() = Vector(-x, -y)
}

data class Money(val amount: Int) : Comparable<Money> {
    override fun compareTo(other: Money) = amount.compareTo(other.amount)
}

class Matrix(private val data: Array<IntArray>) {
    operator fun get(row: Int, col: Int) = data[row][col]
    operator fun set(row: Int, col: Int, value: Int) { data[row][col] = value }
}

class Multiplier(private val factor: Int) {
    operator fun invoke(x: Int) = x * factor
}

class Deck(private val cards: List<String>) {
    operator fun iterator() = cards.iterator()
}

class Range(val start: Int, val end: Int) {
    operator fun contains(value: Int) = value in start..end
}

class CustomPoint(val a: Int, val b: Int, val c: Int) {
    operator fun component1() = a
    operator fun component2() = b
    operator fun component3() = c
}

fun main() {
    val v1 = Vector(1.0, 2.0)
    val v2 = Vector(3.0, 4.0)
    println("v1 + v2 = ${v1 + v2}")
    println("v1 - v2 = ${v1 - v2}")
    println("v1 * 2 = ${v1 * 2.0}")
    println("-v1 = ${-v1}")

    val m1 = Money(100)
    val m2 = Money(200)
    println("m1 < m2: ${m1 < m2}")
    println("m1 > m2: ${m1 > m2}")

    val matrix = Matrix(arrayOf(intArrayOf(1, 2), intArrayOf(3, 4)))
    println("matrix[0,1] = ${matrix[0, 1]}")
    matrix[1, 0] = 10
    println("matrix[1,0] = ${matrix[1, 0]}")

    val double = Multiplier(2)
    println("double(5) = ${double(5)}")

    val deck = Deck(listOf("A", "K", "Q"))
    for (card in deck) print("$card ")
    println()

    val range = Range(1, 10)
    println("5 in range: ${5 in range}")
    println("15 in range: ${15 in range}")

    val (x, y) = v1
    println("Destructured vector: x=$x, y=$y")

    val (a, b, c) = CustomPoint(1, 2, 3)
    println("CustomPoint: $a, $b, $c")
}
