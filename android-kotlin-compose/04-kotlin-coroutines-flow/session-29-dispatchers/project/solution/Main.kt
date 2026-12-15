import kotlinx.coroutines.*

data class Data(val id: Int, val value: String)
data class Result(val id: Int, val processed: String)

suspend fun fetchFromNetwork(): List<Data> = withContext(Dispatchers.IO) {
    delay(500)
    println("Fetch on ${Thread.currentThread().name}")
    (1..10).map { Data(it, "value$it") }
}

suspend fun processData(data: List<Data>): List<Result> = withContext(Dispatchers.Default) {
    println("Process on ${Thread.currentThread().name}")
    data.map { Result(it.id, it.value.uppercase()) }
}

suspend fun saveToDatabase(results: List<Result>) = withContext(Dispatchers.IO) {
    delay(300)
    println("Save on ${Thread.currentThread().name}")
    println("Saved ${results.size} results")
}

fun main() = runBlocking {
    val start = System.currentTimeMillis()

    val data = fetchFromNetwork()
    val results = processData(data)
    saveToDatabase(results)

    println("Total time: ${System.currentTimeMillis() - start}ms")
    println("Results: ${results.take(3)}...")
}
