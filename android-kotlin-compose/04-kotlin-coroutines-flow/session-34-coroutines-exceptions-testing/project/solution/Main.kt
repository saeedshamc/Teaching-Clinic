import kotlinx.coroutines.*
import kotlin.random.Random

data class Data(val id: Int, val value: String)

class ApiClient {
    private var callCount = 0

    suspend fun fetchData(endpoint: String, shouldFail: Boolean = false): Result<Data> {
        callCount++
        delay(100)   // شبیه‌سازی network
        return if (shouldFail && callCount < 3) {
            Result.failure(RuntimeException("Network error"))
        } else {
            Result.success(Data(Random.nextInt(1000), "Data from $endpoint"))
        }
    }

    suspend fun fetchWithRetry(endpoint: String, maxRetries: Int = 3): Result<Data> {
        repeat(maxRetries) { attempt ->
            val result = fetchData(endpoint, shouldFail = attempt < maxRetries - 1)
            if (result.isSuccess) return result
            delay(100 * (attempt + 1))   // exponential backoff
        }
        return Result.failure(RuntimeException("Max retries exceeded"))
    }
}

fun main() = runBlocking {
    val client = ApiClient()

    // success case
    val result1 = client.fetchData("/users")
    println("Result1: ${result1.getOrNull()}")

    // failure case
    val result2 = client.fetchData("/fail", shouldFail = true)
    println("Result2: ${result2.exceptionOrNull()?.message}")

    // retry
    val result3 = client.fetchWithRetry("/retry")
    println("Result3: ${result3.getOrNull()}")
}
