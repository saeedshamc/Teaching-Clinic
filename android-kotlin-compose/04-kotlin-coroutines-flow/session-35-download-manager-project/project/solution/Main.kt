import kotlinx.coroutines.*

fun main() = runBlocking {
    val scope = CoroutineScope(Dispatchers.Default + Job())
    val manager = DownloadManager(scope)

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
    delay(2500)

    println("\n--- Cancelling task 2 ---")
    manager.cancel("2")
    delay(1500)

    stateJob.cancel()
    eventJob.cancel()
    scope.cancel()
}
