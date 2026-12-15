# جلسه ۲۷ — پروژه پردازش داده

## اهداف یادگیری

- همهٔ مفاهیم کالکشن و functional را در یک پروژهٔ واقعی ترکیب کنید.
- یک سیستم تحلیل داده با چند منبع بسازید.
- performance را با sequence و grouping در نظر بگیرید.
- کد تمیز و خوانا با idiomهای Kotlin.

## پیش‌نیازها

- جلسات ۲۳ تا ۲۶ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Data Analyzer** برای پردازش لاگ‌های سرور:

1. `data class LogEntry(val timestamp: Long, val level: String, val message: String, val service: String)`
2. `data class ServiceStats(val service: String, val errorCount: Int, val totalCount: Int, val avgMessageLength: Double)`
3. توابع:
   - `fun analyze(logs: List<LogEntry>): AnalysisResult`
   - `fun errorsByService(logs: List<LogEntry>): Map<String, Int>`
   - `fun topServicesByErrors(logs: List<LogEntry>, n: Int): List<ServiceStats>`
   - `fun hourlyDistribution(logs: List<LogEntry>): Map<Int, Int>`

---

## بخش ۲ — پیاده‌سازی

### Models.kt

```kotlin
data class LogEntry(
    val timestamp: Long,
    val level: String,   // DEBUG, INFO, WARN, ERROR
    val message: String,
    val service: String
)

data class ServiceStats(
    val service: String,
    val errorCount: Int,
    val totalCount: Int,
    val avgMessageLength: Double
)

data class AnalysisResult(
    val totalLogs: Int,
    val errorLogs: Int,
    val warningLogs: Int,
    val serviceStats: List<ServiceStats>,
    val hourlyDistribution: Map<Int, Int>
)
```

### Analyzer.kt

```kotlin
object Analyzer {

    fun analyze(logs: List<LogEntry>): AnalysisResult {
        val errorLogs = logs.count { it.level == "ERROR" }
        val warningLogs = logs.count { it.level == "WARN" }

        val serviceStats = logs
            .groupBy { it.service }
            .map { (service, entries) ->
                ServiceStats(
                    service = service,
                    errorCount = entries.count { it.level == "ERROR" },
                    totalCount = entries.size,
                    avgMessageLength = entries.map { it.message.length }.average()
                )
            }
            .sortedByDescending { it.errorCount }

        val hourly = logs.groupingBy { (it.timestamp / 3600000 % 24).toInt() }
            .eachCount()

        return AnalysisResult(
            totalLogs = logs.size,
            errorLogs = errorLogs,
            warningLogs = warningLogs,
            serviceStats = serviceStats,
            hourlyDistribution = hourly
        )
    }

    fun errorsByService(logs: List<LogEntry>): Map<String, Int> {
        return logs
            .filter { it.level == "ERROR" }
            .groupingBy { it.service }
            .eachCount()
    }

    fun topServicesByErrors(logs: List<LogEntry>, n: Int): List<ServiceStats> {
        return analyze(logs).serviceStats.take(n)
    }

    fun hourlyDistribution(logs: List<LogEntry>): Map<Int, Int> {
        return logs.groupingBy { (it.timestamp / 3600000 % 24).toInt() }.eachCount()
    }
}
```

### Main.kt

```kotlin
fun main() {
    val logs = generateSampleLogs()
    val result = Analyzer.analyze(logs)

    println("=== Analysis Result ===")
    println("Total logs: ${result.totalLogs}")
    println("Errors: ${result.errorLogs}, Warnings: ${result.warningLogs}")
    println("\n=== Service Stats ===")
    result.serviceStats.forEach { println(it) }
    println("\n=== Hourly Distribution ===")
    result.hourlyDistribution.toSortedMap().forEach { (hour, count) ->
        println("%02d:00 - %d logs".format(hour, count))
    }
}

fun generateSampleLogs(): List<LogEntry> {
    val services = listOf("auth", "api", "db", "cache")
    val levels = listOf("DEBUG", "INFO", "WARN", "ERROR")
    val baseTime = System.currentTimeMillis() - 86400000 // yesterday

    return (1..1000).map { i ->
        val service = services.random()
        val level = when {
            i % 10 == 0 -> "ERROR"
            i % 5 == 0 -> "WARN"
            else -> levels.random()
        }
        LogEntry(
            timestamp = baseTime + i * 60000,  // every minute
            level = level,
            message = "Log message $i for $service",
            service = service
        )
    }
}
```

---

## بخش ۳ — چه چیزی یاد گرفتیم

- **groupBy** برای grouping
- **groupingBy().eachCount()** برای count per group
- **fold** برای aggregation
- **mapValues** برای transform groups
- **sortedByDescending** برای sorting
- **sequence** برای large datasets (اختیاری)
- **data class** برای مدل‌ها
- **object** برای utility

---

## جمع‌بندی

این پروژه فاز ۲ (OOP + Collections/Functional) را جمع‌بندی می‌کند — همهٔ مفاهیم در یک پروژهٔ واقعی.

**فاز بعدی:** فاز ۳ — Coroutines و Flow (جلسات ۲۸–۳۵)
