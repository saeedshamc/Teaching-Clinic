# جلسه ۱۱ — Exception و I/O

## اهداف یادگیری

- try/catch/finally و throw را بشناسید.
- Exception سفارشی بسازید.
- `Result` type را برای error handling ببینید.
- File I/O پایه (read/write) را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۱۰ (کالکشن‌ها) کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — try/catch/finally

```kotlin
try {
    val result = 10 / 0
    println(result)
} catch (e: ArithmeticException) {
    println("Error: ${e.message}")
} finally {
    println("This always runs")
}
```

### چند catch

```kotlin
try {
    // code
} catch (e: FileNotFoundException) {
    // handle specific
} catch (e: IOException) {
    // handle general
} catch (e: Exception) {
    // catch-all
}
```

### throw

```kotlin
fun checkAge(age: Int) {
    if (age < 0) throw IllegalArgumentException("Age cannot be negative")
    if (age > 150) throw IllegalArgumentException("Invalid age")
}
```

---

## بخش ۲ — Exception سفارشی

```kotlin
class ValidationException(message: String) : Exception(message)

fun validateEmail(email: String) {
    if (!email.contains("@")) throw ValidationException("Invalid email")
}
```

یا sealed class برای چند نوع خطا:

```kotlin
sealed class AppError(message: String) : Exception(message) {
    class NetworkError : AppError("Network error")
    class ServerError(val code: Int) : AppError("Server error $code")
    class UnknownError : AppError("Unknown error")
}
```

---

## بخش ۳ — Result Type

`Result` برای برگرداندن success/failure بدون throw:

```kotlin
fun parseNumber(s: String): Result<Int> {
    return try {
        Result.success(s.toInt())
    } catch (e: NumberFormatException) {
        Result.failure(e)
    }
}

val result = parseNumber("42")
result.onSuccess { println("Value: $it") }
result.onFailure { println("Error: ${it.message}") }

// یا با getOrElse
val value = result.getOrElse { 0 }
```

---

## بخش ۴ — File I/O

### خواندن و نوشتن فایل

```kotlin
import java.io.File

val file = File("test.txt")

// نوشتن
file.writeText("Hello, Kotlin!")

// خواندن
val content = file.readText()
println(content)

// اضافه کردن
file.appendText("\nNew line")

// خواندن خط به خط
file.forEachLine { println(it) }

// بررسی وجود
println("Exists: ${file.exists()}")
println("Size: ${file.length()} bytes")
```

### مسیر

```kotlin
val path = "src/main/resources/data.txt"
val file = File(path)
val absolute = file.absolutePath
val parent = file.parentFile
```

---

## بخش ۵ — Buffered Reader/Writer

برای فایل‌های بزرگ:

```kotlin
import java.io.BufferedReader
import java.io.FileReader

FileReader("big.txt").use { reader ->
    BufferedReader(reader).use { br ->
        var line: String?
        while (br.readLine().also { line = it } != null) {
            println(line)
        }
    }
}
```

`use` فایل را بعد از اتمام کار می‌بندد (مثل try-with-resources در Java).

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `catch (e: Exception)` برای همه | اول specific، بعد general |
| `throw Exception("msg")` | Exception سفارشی یا IllegalArgumentException |
| `File("path").readText()` بدون try | ممکن است FileNotFoundException بدهد |
| فراموش کردن `use` برای stream | همیشه `use` برای بستن resource |

---

## جمع‌بندی

در این جلسه try/catch/finally، throw، Exception سفارشی، Result و File I/O پایه را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-12-stdlib-and-tools/` — کتابخانه استاندارد و ابزارها
