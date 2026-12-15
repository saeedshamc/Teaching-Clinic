import kotlinx.coroutines.*

suspend fun cpuWork(name: String): String {
    withContext(Dispatchers.Default) {
        // شبیه‌سازی CPU work
        var sum = 0L
        repeat(1000000) { sum += it }
        println("$name on ${Thread.currentThread().name}: sum=$sum")
    }
    return "Done $name"
}

suspend fun ioWork(name: String): String {
    withContext(Dispatchers.IO) {
        delay(500)   // شبیه‌سازی network/disk
        println("$name on ${Thread.currentThread().name}")
    }
    return "IO done $name"
}

fun main() = runBlocking {
    println("Main thread: ${Thread.currentThread().name}")

    // launch با dispatcher مختلف
    val jobs = listOf(
        launch(Dispatchers.Default) { cpuWork("CPU1") },
        launch(Dispatchers.Default) { cpuWork("CPU2") },
        launch(Dispatchers.IO) { ioWork("IO1") },
        launch(Dispatchers.IO) { ioWork("IO2") }
    )
    jobs.forEach { it.join() }

    // withContext — تغییر dispatcher در وسط
    println("\nBefore withContext: ${Thread.currentThread().name}")
    val result = withContext(Dispatchers.IO) {
        delay(100)
        "Result from IO"
    }
    println("After withContext: ${Thread.currentThread().name}")
    println(result)

    // CoroutineContext combination
    val scope = CoroutineScope(Dispatchers.Default + Job())
    scope.launch {
        println("In scope: ${Thread.currentThread().name}")
    }
    scope.coroutineContext[Job]?.join()
    scope.cancel()
}
