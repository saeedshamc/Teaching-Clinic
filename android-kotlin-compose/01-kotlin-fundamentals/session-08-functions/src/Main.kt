// expression body
fun add(a: Int, b: Int) = a + b
fun greet(name: String) = println("Hello, $name!")

// block body
fun multiply(a: Int, b: Int): Int {
    return a * b
}

// پیش‌فرض
fun greetDefault(name: String = "Guest", greeting: String = "Hello") {
    println("$greeting, $name!")
}

// named arguments
fun createUser(name: String, age: Int, city: String) {
    println("User: $name, Age: $age, City: $city")
}

// vararg
fun printAll(vararg items: String) {
    for (item in items) print("$item ")
    println()
}

fun sum(vararg numbers: Int): Int = numbers.sum()

// Pair return
fun minMax(a: Int, b: Int): Pair<Int, Int> {
    return if (a < b) Pair(a, b) else Pair(b, a)
}

fun main() {
    println("add: ${add(3, 5)}")
    println("multiply: ${multiply(4, 6)}")
    greet("Saeed")
    greetDefault()
    greetDefault(name = "Ali", greeting = "Hi")
    createUser(city = "Tehran", name = "Reza", age = 28)
    printAll("x", "y", "z")
    printAll("single")
    println("sum: ${sum(1, 2, 3, 4)}")
    val (min, max) = minMax(10, 5)
    println("Min: $min, Max: $max")
}
