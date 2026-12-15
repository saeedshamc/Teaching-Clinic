import kotlinx.coroutines.*

class DownloadManager(private val scope: CoroutineScope) {

    suspend fun download(url: String): Result<String> {
        return try {
            delay(500 + (url.length % 500).toLong())   // شبیه‌سازی دانلود
            Result.success("Content of $url")
        } catch (e: CancellationException) {
            Result.failure(e)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun downloadAll(urls: List<String>): List<Result<String>> {
        return coroutineScope {
            urls.map { url ->
                async { download(url) }
            }.awaitAll()
        }
    }

    fun downloadAsync(urls: List<String>, onProgress: (Int, Int) -> Unit) {
        scope.launch {
            var completed = 0
            urls.forEach { url ->
                download(url)
                completed++
                onProgress(completed, urls.size)
            }
        }
    }
}

fun main() = runBlocking {
    val manager = DownloadManager(this)
    val urls = listOf(
        "https://example.com/file1",
        "https://example.com/file2",
        "https://example.com/file3",
        "https://example.com/file4"
    )

    println("=== Download All ===")
    val start = System.currentTimeMillis()
    val results = manager.downloadAll(urls)
    println("Took: ${System.currentTimeMillis() - start}ms")
    results.forEach { println(it) }

    println("\n=== Download with Progress ===")
    manager.downloadAsync(urls) { done, total ->
        println("Progress: $done/$total")
    }
    delay(3000)   // صبر برای اتمام
}
