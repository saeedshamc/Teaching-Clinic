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
