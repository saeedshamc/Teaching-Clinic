fun String.toTitleCase(): String =
    split(" ").joinToString(" ") { it.replaceFirstChar { c -> c.uppercase() } }

fun String.mask(showLast: Int = 4, maskChar: Char = '*'): String =
    if (length <= showLast) this
    else maskChar.toString().repeat(length - showLast) + takeLast(showLast)

fun <T> List<T>.sumBy(selector: (T) -> Double): Double =
    sumOf { selector(it) }

fun Int.toRoman(): String {
    val romanNumerals = linkedMapOf(
        1000 to "M", 900 to "CM", 500 to "D", 400 to "CD",
        100 to "C", 90 to "XC", 50 to "L", 40 to "XL",
        10 to "X", 9 to "IX", 5 to "V", 4 to "IV", 1 to "I"
    )
    var num = this
    val result = StringBuilder()
    for ((value, symbol) in romanNumerals) {
        while (num >= value) {
            result.append(symbol)
            num -= value
        }
    }
    return result.toString()
}

fun main() {
    println("hello world".toTitleCase())
    println("1234567890123456".mask())
    println("+989123456789".mask(showLast = 4))

    val products = listOf(
        Product("Laptop", 1000.0),
        Product("Phone", 500.0),
        Product("Mouse", 25.0)
    )
    println("Total: ${products.sumBy { it.price }}")

    println("42 = ${42.toRoman()}")
    println("1994 = ${1994.toRoman()}")
    println("2024 = ${2024.toRoman()}")
}

data class Product(val name: String, val price: Double)
