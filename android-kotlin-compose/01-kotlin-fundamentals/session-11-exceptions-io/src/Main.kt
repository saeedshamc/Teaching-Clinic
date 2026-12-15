import java.io.File

class ValidationException(message: String) : Exception(message)

sealed class AppError(message: String) : Exception(message) {
    class NetworkError : AppError("Network error")
    class ServerError(val code: Int) : AppError("Server error $code")
}

fun parseNumber(s: String): Result<Int> {
    return try {
        Result.success(s.toInt())
    } catch (e: NumberFormatException) {
        Result.failure(e)
    }
}

fun validateAge(age: Int) {
    if (age < 0) throw ValidationException("Age cannot be negative")
    if (age > 150) throw ValidationException("Invalid age: $age")
}

fun main() {
    // try/catch
    try {
        val result = 10 / 0
        println(result)
    } catch (e: ArithmeticException) {
        println("Arithmetic error: ${e.message}")
    } finally {
        println("Finally block")
    }

    // چند catch
    try {
        val list = listOf(1, 2, 3)
        println(list[10])
    } catch (e: IndexOutOfBoundsException) {
        println("Index error: ${e.message}")
    } catch (e: Exception) {
        println("General error: ${e.message}")
    }

    // throw
    try {
        validateAge(-5)
    } catch (e: ValidationException) {
        println("Validation: ${e.message}")
    }

    // Result
    val r1 = parseNumber("42")
    val r2 = parseNumber("abc")
    r1.onSuccess { println("Parsed: $it") }
    r2.onFailure { println("Parse error: ${it.message}") }
    println("Value or 0: ${r1.getOrElse { 0 }}")

    // File I/O
    val file = File("test_output.txt")
    file.writeText("Hello, Kotlin!\nLine 2")
    println("File content: ${file.readText()}")
    file.appendText("\nLine 3")
    println("After append: ${file.readText()}")
    file.forEachLine { println("Line: $it") }
    println("Exists: ${file.exists()}, Size: ${file.length()}")

    // پاک‌سازی
    file.delete()
}
