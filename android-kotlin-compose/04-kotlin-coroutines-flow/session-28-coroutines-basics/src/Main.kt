import kotlinx.coroutines.*

suspend fun fetchData(): String {
    delay(1000)
    return "Data from network"
}

suspend fun fetchMoreData(): Int {
    delay(500)
    return 42
}

fun main() = runBlocking {
    println("Start")

    // launch — fire and forget
    launch {
        delay(1000)
        println("Launched coroutine done")
    }

    // async — with result
    val deferred1 = async {
        fetchData()
    }
    val deferred2 = async {
        fetchMoreData()
    }

    println("End of main")

    // await results
    val data = deferred1.await()
    val num = deferred2.await()
    println("Got: $data, $num")

    // sequential
    println("Sequential:")
    val d1 = fetchData()
    println(d1)
    val d2 = fetchMoreData()
    println(d2)

    // parallel with async
    println("Parallel:")
    val start = System.currentTimeMillis()
    val p1 = async { fetchData() }
    val p2 = async { fetchMoreData() }
    p1.await(); p2.await()
    println("Parallel took: ${System.currentTimeMillis() - start}ms")

    // job control
    val job = launch {
        repeat(5) {
            delay(500)
            println("Tick $it")
        }
    }
    delay(1200)
    job.cancel()
    println("Job cancelled")
}
