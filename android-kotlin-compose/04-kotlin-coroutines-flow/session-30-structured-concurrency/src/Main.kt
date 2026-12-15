import kotlinx.coroutines.*

suspend fun task1() {
    delay(1000)
    println("Task1 done")
}

suspend fun task2() {
    delay(500)
    println("Task2 done")
}

suspend fun failingTask() {
    delay(100)
    throw RuntimeException("Task failed")
}

fun main() = runBlocking {
    // coroutineScope — منتظر childها می‌ماند
    println("=== coroutineScope ===")
    coroutineScope {
        launch { task1() }
        launch { task2() }
    }
    println("All tasks done")

    // supervisorScope — independent tasks
    println("\n=== supervisorScope ===")
    supervisorScope {
        launch {
            try {
                failingTask()
            } catch (e: Exception) {
                println("Caught: ${e.message}")
            }
        }
        launch { delay(500); println("Independent task done") }
    }

    // cancellation
    println("\n=== Cancellation ===")
    val job = launch {
        repeat(10) { i ->
            delay(200)
            println("Tick $i")
            ensureActive()
        }
    }
    delay(500)
    job.cancel()
    println("Job cancelled")

    // async with cancellation
    println("\n=== async cancellation ===")
    val deferred = async {
        try {
            delay(5000)
            "Result"
        } catch (e: CancellationException) {
            "Cancelled"
        }
    }
    delay(100)
    deferred.cancel()
    println(deferred.await())
}
