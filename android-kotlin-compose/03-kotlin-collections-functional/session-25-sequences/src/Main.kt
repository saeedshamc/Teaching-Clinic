fun fibonacci(): Sequence<Long> = generateSequence(0L to 1L) { (a, b) ->
    b to (a + b)
}.map { it.first }

fun main() {
    val nums = listOf(1, 2, 3, 4, 5)

    // Iterable vs Sequence
    println("Iterable:")
    nums.filter { it % 2 == 0 }.map { it * 10 }.forEach { print("$it ") }
    println()

    println("Sequence:")
    nums.asSequence().filter { it % 2 == 0 }.map { it * 10 }.forEach { print("$it ") }
    println()

    // Fibonacci
    val fib = fibonacci().take(10).toList()
    println("Fibonacci: $fib")

    // sequence builder
    val seq = sequence {
        yield(1)
        yield(2)
        yieldAll(listOf(3, 4, 5))
    }
    println("Sequence builder: ${seq.toList()}")

    // performance — take stops early
    val result = (1..1000000).asSequence()
        .filter { it % 2 == 0 }
        .map { it * it }
        .take(5)
        .toList()
    println("Performance: $result")

    // terminal operations
    val seq2 = nums.asSequence().filter { it > 2 }
    println("Count: ${seq2.count()}")
    println("First: ${seq2.firstOrNull()}")

    // constrainOnce
    val constrained = nums.asSequence().constrainOnce()
    println("Constrained: ${constrained.toList()}")
    // println(constrained.toList())  // ❌ error
}
