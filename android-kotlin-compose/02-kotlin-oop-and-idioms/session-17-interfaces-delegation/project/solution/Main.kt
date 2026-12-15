import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

interface Logger {
    fun log(level: String, msg: String)
}

class ConsoleLogger : Logger {
    override fun log(level: String, msg: String) =
        println("[$level] $msg")
}

class FileLogger : Logger {
    private val logs = mutableListOf<String>()
    override fun log(level: String, msg: String) {
        logs.add("[$level] $msg")
    }
    fun all() = logs.toList()
}

class FilteringLogger(private val logger: Logger, private val minLevel: String) : Logger by logger {
    private val levels = listOf("DEBUG", "INFO", "WARN", "ERROR")
    override fun log(level: String, msg: String) {
        if (levels.indexOf(level) >= levels.indexOf(minLevel)) {
            logger.log(level, msg)
        }
    }
}

class TimestampLogger(private val logger: Logger) : Logger by logger {
    override fun log(level: String, msg: String) {
        val ts = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"))
        logger.log(level, "[$ts] $msg")
    }
}

fun main() {
    val console = ConsoleLogger()
    val file = FileLogger()

    val filtered = FilteringLogger(file, "WARN")
    val timestamped = TimestampLogger(filtered)

    console.log("DEBUG", "Debug message")
    console.log("INFO", "Info message")
    console.log("WARN", "Warning message")
    console.log("ERROR", "Error message")

    println("\n--- File logs (only WARN+) ---")
    timestamped.log("DEBUG", "Should be filtered")
    timestamped.log("INFO", "Should be filtered")
    timestamped.log("WARN", "Warning logged")
    timestamped.log("ERROR", "Error logged")

    file.all().forEach { println(it) }
}
