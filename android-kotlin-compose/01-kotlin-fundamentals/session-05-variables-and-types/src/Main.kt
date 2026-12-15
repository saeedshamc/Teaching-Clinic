fun main() {
    // val vs var
    val name = "Saeed"
    var age = 30
    age = 31
    println("Name: $name, Age: $age")

    // انواع داده
    val intVal: Int = 42
    val longVal: Long = 42L
    val doubleVal: Double = 3.14159
    val floatVal: Float = 3.14f
    val boolVal: Boolean = true
    val charVal: Char = 'A'
    val stringVal: String = "Hello"

    println("Int: $intVal, Long: $longVal, Double: $doubleVal")
    println("Float: $floatVal, Bool: $boolVal, Char: $charVal, String: $stringVal")

    // Type inference
    val inferred = 100  // Int
    println("Inferred type: ${inferred::class.simpleName}")

    // تبدیل نوع
    val num = 42
    val dbl = num.toDouble()
    val str = num.toString()
    println("Double: $dbl, String: $str, Back to Int: ${str.toInt()}")

    // Template string
    val person = "Ali"
    val score = 95
    println("Student: $person scored ${score + 5} points")
}
