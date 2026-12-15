import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

class DownloadManager(private val scope: CoroutineScope) {

    private val _state = MutableStateFlow<DownloadState>(DownloadState.Idle)
    val state: StateFlow<DownloadState> = _state.asStateFlow()

    private val _events = MutableSharedFlow<DownloadEvent>(replay = 0)
    val events: SharedFlow<DownloadEvent> = _events.asSharedFlow()

    private val downloadJobs = mutableMapOf<String, Job>()
    private val results = mutableMapOf<String, String>()

    fun download(task: DownloadTask) {
        val job = scope.launch {
            _state.value = DownloadState.Downloading(
                currentProgress() + (task.id to DownloadProgress(task.id, 0, task.size, 0f))
            )
            _events.emit(DownloadEvent(DownloadEvent.EventType.STARTED, task.id))

            try {
                val result = downloadWithRetry(task)
                results[task.id] = result
                _events.emit(DownloadEvent(DownloadEvent.EventType.COMPLETED, task.id, result))
                updateProgress(task.id) { it.copy(downloaded = task.size, percentage = 100f) }
            } catch (e: CancellationException) {
                _events.emit(DownloadEvent(DownloadEvent.EventType.CANCELLED, task.id))
                throw e
            } catch (e: Exception) {
                _events.emit(DownloadEvent(DownloadEvent.EventType.FAILED, task.id, e.message))
                _state.value = DownloadState.Error(e.message ?: "Unknown error", task.id)
            }
        }
        downloadJobs[task.id] = job
    }

    fun downloadAll(tasks: List<DownloadTask>) {
        tasks.forEach { download(it) }
    }

    fun cancel(taskId: String) {
        downloadJobs[taskId]?.cancel()
        downloadJobs.remove(taskId)
    }

    fun cancelAll() {
        downloadJobs.values.forEach { it.cancel() }
        downloadJobs.clear()
    }

    private suspend fun downloadWithRetry(task: DownloadTask, maxRetries: Int = 3): String {
        repeat(maxRetries) { attempt ->
            try {
                return performDownload(task)
            } catch (e: Exception) {
                if (attempt == maxRetries - 1) throw e
                delay(1000L * (attempt + 1))
            }
        }
        throw IllegalStateException("Max retries exceeded")
    }

    private suspend fun performDownload(task: DownloadTask): String {
        val chunkSize = task.size / 10
        var downloaded = 0L

        for (i in 1..10) {
            delay(200)
            downloaded += chunkSize
            updateProgress(task.id) {
                it.copy(downloaded = downloaded, percentage = (downloaded * 100f / task.size))
            }
            _events.emit(
                DownloadEvent(
                    DownloadEvent.EventType.PROGRESS,
                    task.id,
                    "${(downloaded * 100 / task.size)}%"
                )
            )
        }

        return "file://${task.fileName}"
    }

    private fun currentProgress(): Map<String, DownloadProgress> {
        return when (val s = _state.value) {
            is DownloadState.Downloading -> s.progress
            else -> emptyMap()
        }
    }

    private fun updateProgress(taskId: String, transform: (DownloadProgress) -> DownloadProgress) {
        val current = _state.value
        if (current is DownloadState.Downloading) {
            val updated = current.progress[taskId]?.let(transform)
            if (updated != null) {
                _state.value = DownloadState.Downloading(
                    current.progress + (taskId to updated)
                )
            }
        }
    }
}
