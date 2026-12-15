import java.io.File
import java.io.FileNotFoundException

fun readNumbers(file: File): Result<List<Int>> {
    return try {
        val lines = file.readLines()
        val numbers = lines.mapNotNull { it.trim().toIntOrNull() }
        Result.success(numbers)
    } catch (e: FileNotFoundException) {
        Result.failure(e)
    } catch (e: Exception) {
        Result.failure(e)
    }
}

fun main() {
    // فایل خوب
    val goodFile = File("numbers_good.txt")
    goodFile.writeText("1\n2\n3\n4\n5")
    readNumbers(goodFile).onSuccess {
        println("Numbers: $it, Sum: ${it.sum()}")
    }.onFailure {
        println("Error: ${it.message}")
    }

    // فایل نیست
    val missingFile = File("numbers_missing.txt")
    readNumbers(missingFile).onSuccess {
        println("Numbers: $it")
    }.onFailure {
        println("Error reading file: ${it.message}")
    }

    // فایل با محتوای بد
    val badFile = File("numbers_bad.txt")
    badFile.writeText("1\nabc\n3\n")
    readNumbers(badFile).onSuccess {
        println("Numbers: $it")  // abc نادیده گرفته می‌شود
    }

    goodFile.delete(); badFile.delete()
}
