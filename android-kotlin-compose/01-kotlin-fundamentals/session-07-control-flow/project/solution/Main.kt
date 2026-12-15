fun calculate(a: Double, b: Double, op: String): String {
    return when (op) {
        "+" -> "${a + b}"
        "-" -> "${a - b}"
        "*" -> "${a * b}"
        "/" -> if (b != 0.0) "${a / b}" else "Error: Division by zero"
        else -> "Unknown operator"
    }
}

fun main() {
    println(calculate(10.0, 3.0, "+"))  // 13.0
    println(calculate(10.0, 3.0, "-"))  // 7.0
    println(calculate(10.0, 3.0, "*"))  // 30.0
    println(calculate(10.0, 3.0, "/"))  // 3.3333333333333335
    println(calculate(10.0, 0.0, "/"))  // Error: Division by zero
}
