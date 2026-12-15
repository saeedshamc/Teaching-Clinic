import kotlin.system.measureTimeMillis

fun main() {
    // require
    fun divide(a: Int, b: Int): Int {
        require(b != 0) { "Cannot divide by zero" }
        return a / b
    }
    println("divide: ${divide(10, 2)}")
    try { divide(10, 0) } catch (e: IllegalArgumentException) { println("Caught: ${e.message}") }

    // check
    fun pop(list: MutableList<Int>): Int {
        check(list.isNotEmpty()) { "List is empty" }
        return list.removeAt(list.size - 1)
    }
    val list = mutableListOf(1, 2, 3)
    println("pop: ${pop(list)}")

    // repeat
    repeat(3) { i -> println("Repeat $i") }

    // let
    val name: String? = "Saeed"
    val length = name?.let { it.length } ?: 0
    println("Length: $length")

    // apply
    val sb = StringBuilder().apply {
        append("Hello").append(" ").append("World")
    }
    println(sb)

    // also
    val list2 = mutableListOf(1, 2, 3).also {
        println("Created: $it")
    }

    // run
    val result = "hello".run {
        this.uppercase() + "!"
    }
    println(result)

    // lazy
    var computed = 0
    val expensive by lazy {
        computed++
        println("Computing...")
        42
    }
    println("Before: $computed")
    println("expensive: $expensive")
    println("expensive again: $expensive")
    println("After: $computed")

    // measureTimeMillis
    val time = measureTimeMillis {
        repeat(100000) { }
    }
    println("Took $time ms")
}
