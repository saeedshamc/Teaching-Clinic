import kotlinx.coroutines.flow.*

data class DownloadTask(
    val id: String,
    val url: String,
    val fileName: String,
    val size: Long
)

data class DownloadProgress(
    val taskId: String,
    val downloaded: Long,
    val total: Long,
    val percentage: Float
)

sealed interface DownloadState {
    object Idle : DownloadState
    data class Downloading(val progress: Map<String, DownloadProgress>) : DownloadState
    data class Completed(val results: Map<String, String>) : DownloadState
    data class Error(val message: String, val failedTask: String?) : DownloadState
}

data class DownloadEvent(
    val type: EventType,
    val taskId: String,
    val message: String? = null
) {
    enum class EventType { STARTED, PROGRESS, COMPLETED, FAILED, CANCELLED }
}
