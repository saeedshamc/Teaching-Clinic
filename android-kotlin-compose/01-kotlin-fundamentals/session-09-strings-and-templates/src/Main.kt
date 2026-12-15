fun main() {
    // String template
    val name = "Saeed"
    val age = 30
    println("Name: $name")
    println("Next year: ${age + 1}")
    println("Uppercase: ${name.uppercase()}")
    println("Length: ${name.length}")

    // Raw string
    val text = """
        Line 1
        Line 2
        Line 3
    """.trimIndent()
    println(text)

    // متدهای String
    val s = "Hello World"
    println("Length: ${s.length}")
    println("Upper: ${s.uppercase()}")
    println("Lower: ${s.lowercase()}")
    println("Trim: '${"  spaced  ".trim()}'")
    println("Substring: ${s.substring(0, 5)}")
    println("Replace: ${s.replace("o", "0")}")
    println("Contains World: ${s.contains("World")}")
    println("Starts Hello: ${s.startsWith("Hello")}")
    println("Ends World: ${s.endsWith("World")}")
    println("Split: ${s.split(" ")}")
    println("Reversed: ${s.reversed()}")

    // isEmpty/isBlank
    val empty = ""
    val blank = "   "
    println("empty.isEmpty: ${empty.isEmpty()}, blank.isBlank: ${blank.isBlank()}")

    // Format
    val pi = 3.14159
    println("PI: %.2f".format(pi))
    println("Number: %05d".format(42))
    println("Pad: [%-10s]".format("Hi"))

    // مقایسه
    val a = "Hello"; val b = "Hello"; val c = "hello"
    println("a == b: ${a == b}")       // true
    println("a == c: ${a == c}")       // false
    println("a equals c ignoreCase: ${a.equals(c, ignoreCase = true)}")  // true
}
