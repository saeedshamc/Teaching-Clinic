// Extension functions
fun String.addExclamation(): String = this + "!"
fun Int.double(): Int = this * 2
fun String.shout(): String = uppercase() + "!"

// Extension property
val String.wordCount: Int
    get() = trim().split(Regex("\\s+")).filter { it.isNotEmpty() }.size

val String.isPalindrome: Boolean
    get() {
        val clean = lowercase().filter { it.isLetterOrDigit() }
        return clean == clean.reversed()
    }

// Generic extension
fun <T> List<T>.secondOrNull(): T? = getOrNull(1)
fun <T> T?.orDefault(default: T): T = this ?: default

// Member vs extension
class Person(val name: String) {
    fun greet() = println("Hello $name")   // member
}
fun Person.farewell() = println("Bye $name")  // extension

fun main() {
    println("Saeed".addExclamation())
    println(5.double())
    println("HELLO".shout())

    println("Hello World".wordCount)
    println("level".isPalindrome)
    println("A man a plan a canal Panama".isPalindrome)

    println(listOf(1, 2, 3).secondOrNull())
    println(listOf(1).secondOrNull())

    val name: String? = null
    println(name.orDefault("Guest"))

    val p = Person("Saeed")
    p.greet()      // member
    p.farewell()   // extension
}
