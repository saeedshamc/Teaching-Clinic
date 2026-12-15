fun generateSampleLogs(): List<LogEntry> {
    val services = listOf("auth", "api", "db", "cache")
    val levels = listOf("DEBUG", "INFO", "WARN", "ERROR")
    val baseTime = System.currentTimeMillis() - 86400000

    return (1..1000).map { i ->
        val service = services[(i * 7) % services.size]
        val level = when {
            i % 10 == 0 -> "ERROR"
            i % 5 == 0 -> "WARN"
            else -> levels[(i * 3) % levels.size]
        }
        LogEntry(
            timestamp = baseTime + i * 60000,
            level = level,
            message = "Log message $i for $service",
            service = service
        )
    }
}

fun main() {
    val logs = generateSampleLogs()
    val result = Analyzer.analyze(logs)

    println("=== Analysis Result ===")
    println("Total logs: ${result.totalLogs}")
    println("Errors: ${result.errorLogs}, Warnings: ${result.warningLogs}")

    println("\n=== Service Stats ===")
    result.serviceStats.forEach { println(it) }

    println("\n=== Errors by Service ===")
    Analyzer.errorsByService(logs).forEach { (service, count) ->
        println("$service: $count errors")
    }

    println("\n=== Top 2 Services by Errors ===")
    Analyzer.topServicesByErrors(logs, 2).forEach { println(it) }

    println("\n=== Hourly Distribution ===")
    result.hourlyDistribution.toSortedMap().forEach { (hour, count) ->
        println("%02d:00 - %d logs".format(hour, count))
    }
}
