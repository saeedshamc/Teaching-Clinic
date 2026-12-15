fun isPalindrome(s: String): Boolean {
    val clean = s.lowercase().filter { it.isLetterOrDigit() }
    return clean == clean.reversed()
}

fun fibonacci(n: Int): Long {
    if (n <= 0) return 0
    if (n == 1) return 1
    var a = 0L; var b = 1L
    repeat(n - 1) { val tmp = a + b; a = b; b = tmp }
    return b
}

fun factorial(n: Int): Long {
    if (n < 0) throw IllegalArgumentException("n must be >= 0")
    var result = 1L
    for (i in 2..n) result *= i
    return result
}

fun main() {
    println("Palindrome 'level': ${isPalindrome("level")}")  // true
    println("Palindrome 'hello': ${isPalindrome("hello")}")  // false
    println("Palindrome 'A man, a plan, a canal: Panama': ${isPalindrome("A man, a plan, a canal: Panama")}")
    println("Fibonacci 10: ${fibonacci(10)}")   // 55
    println("Factorial 5: ${factorial(5)}")     // 120
}
