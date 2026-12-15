# جلسه ۳۵ — پروژه Download Manager

## اهداف یادگیری

- همهٔ مفاهیم coroutine و Flow را در یک پروژهٔ واقعی ترکیب کنید.
- یک download manager با progress، cancellation و error handling بسازید.
- StateFlow برای UI state و SharedFlow برای events.
- Testing با runTest.

## پیش‌نیازها

- جلسات ۲۸ تا ۳۴ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Download Manager** با این قابلیت‌ها:

1. دانلود چند فایل با progress
2. Cancellation پشتیبانی شود
3. StateFlow برای state کلی (idle, downloading, completed, error)
4. SharedFlow برای events (progress, complete, error)
5. Retry با exponential backoff
6. تست با runTest

---

## بخش ۲ — پیاده‌سازی

### Models.kt

```kotlin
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
```

### DownloadManager.kt

```kotlin
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

class DownloadManager(private val scope: CoroutineScope) {

    private val _state = MutableStateFlow<DownloadState>(DownloadState.Idle)
    val state: StateFlow<DownloadState> = _state.asStateFlow()

    private val _events = MutableSharedFlow<DownloadEvent>(replay = 0)
    val events: SharedFlow<DownloadEvent> = _events.asSharedFlow()

    private val downloadJobs = mutableMapOf<String, Job>()

    fun download(task: DownloadTask) {
        val job = scope.launch {
            _state.value = DownloadState.Downloading(
                (currentProgress() + (task.id to DownloadProgress(task.id, 0, task.size, 0f)))
            )
            _events.emit(DownloadEvent(DownloadEvent.EventType.STARTED, task.id))

            try {
                val result = downloadWithRetry(task)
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
        scope.launch {
            tasks.forEach { download(it) }
        }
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
                delay(1000L * (attempt + 1))   // exponential backoff
            }
        }
        throw IllegalStateException("Max retries exceeded")
    }

    private suspend fun performDownload(task: DownloadTask): String {
        val chunkSize = task.size / 10
        var downloaded = 0L

        for (i in 1..10) {
            delay(200)   // شبیه‌سازی download chunk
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
```

### Main.kt

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val scope = CoroutineScope(Dispatchers.Default + Job())
    val manager = DownloadManager(scope)

    // collect state
    val stateJob = launch {
        manager.state.collect { state ->
            when (state) {
                DownloadState.Idle -> println("State: Idle")
                is DownloadState.Downloading -> {
                    println("State: Downloading ${state.progress.size} tasks")
                    state.progress.forEach { (id, p) ->
                        println("  $id: ${p.percentage.toInt()}%")
                    }
                }
                is DownloadState.Completed -> println("State: Completed ${state.results.size}")
                is DownloadState.Error -> println("State: Error - ${state.message}")
            }
        }
    }

    // collect events
    val eventJob = launch {
        manager.events.collect { event ->
            println("Event: ${event.type} - ${event.taskId} ${event.message ?: ""}")
        }
    }

    val tasks = listOf(
        DownloadTask("1", "https://example.com/file1.zip", "file1.zip", 1000),
        DownloadTask("2", "https://example.com/file2.zip", "file2.zip", 2000),
        DownloadTask("3", "https://example.com/file3.zip", "file3.zip", 1500)
    )

    manager.downloadAll(tasks)
    delay(3000)

    // cancel one
    manager.cancel("2")
    delay(1000)

    stateJob.cancel()
    eventJob.cancel()
    scope.cancel()
}
```

---

## بخش ۳ — چه چیزی یاد گرفتیم

- StateFlow برای UI state
- SharedFlow برای events
- structured concurrency با CoroutineScope
- cancellation با Job
- retry با exponential backoff
- progress tracking

---

## جمع‌بندی

این پروژه فاز ۳ (Coroutines و Flow) را جمع‌بندی می‌کند — همهٔ مفاهیم در یک پروژهٔ واقعی.

**فاز بعدی:** فاز ۴ — مبانی Android (جلسات ۳۶–۴۵)
