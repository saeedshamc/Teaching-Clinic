data class LogEntry(
    val timestamp: Long,
    val level: String,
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
