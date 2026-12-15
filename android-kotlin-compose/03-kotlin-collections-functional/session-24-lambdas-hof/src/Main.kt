// Lambda syntax
val sum = { a: Int, b: Int -> a + b }
val square = { it * it }
val greet: (String) -> Unit = { name -> println("Hello $name") }

// Function type
val add: (Int, Int) -> Int = { a, b -> a + b }
val noParams: () -> Int = { 42 }

// Higher-order function
fun operate(a: Int, b: Int, operation: (Int, Int) -> Int): Int = operation(a, b)

// Function as return (closure)
fun multiplier(factor: Int): (Int) -> Int = { x -> x * factor }

// Function reference
fun isEven(x: Int) = x % 2 == 0

fun main() {
    println("sum(3,4): ${sum(3, 4)}")
    println("square(5): ${square(5)}")
    greet("Saeed")
    println("add(2,3): ${add(2, 3)}")
    println("noParams(): ${noParams()}")

    // trailing lambda
    val result = operate(5, 3) { x, y -> x + y }
    println("operate: $result")

    // closure
    val double = multiplier(2)
    val triple = multiplier(3)
    println("double(5): ${double(5)}, triple(5): ${triple(5)}")

    // function reference
    val filtered = listOf(1, 2, 3, 4).filter(::isEven)
    println("Filtered: $filtered")

    // named lambda parameter
    listOf(1, 2, 3).forEach { number ->
        println("Number: $number")
    }
}
