# راه‌حل تمرین‌های جلسه ۱۱

## آسان

```kotlin
try { println(10 / 0) } catch (e: ArithmeticException) { println("Error") }
fun check(x: Int) { if (x < 0) throw IllegalArgumentException("Negative") }
File("test.txt").writeText("Hello")
println(File("test.txt").readText())
```

## متوسط

### ۴. Result
```kotlin
fun safeDivide(a: Int, b: Int): Result<Int> = try {
    Result.success(a / b)
} catch (e: ArithmeticException) {
    Result.failure(e)
}
```

### ۵. چند catch
```kotlin
try {
    val x = File("nonexistent").readText().toInt()
} catch (e: FileNotFoundException) {
    println("File not found")
} catch (e: NumberFormatException) {
    println("Not a number")
}
```

## سخت

### ۶. Validation
```kotlin
class ValidationException(msg: String) : Exception(msg)
data class User(val name: String, val age: Int) {
    init {
        if (name.isBlank()) throw ValidationException("Name required")
        if (age !in 0..150) throw ValidationException("Invalid age")
    }
}
```

### ۷. Buffered read
```kotlin
FileReader("big.txt").use { reader ->
    BufferedReader(reader).use { br ->
        var line: String?
        while (br.readLine().also { line = it } != null) {
            println(line)
        }
    }
}
```
