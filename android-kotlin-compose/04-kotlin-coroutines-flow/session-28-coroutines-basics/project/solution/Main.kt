import kotlinx.coroutines.*

suspend fun download(url: String): String {
    delay(1000)   // شبیه‌سازی دانلود
    return "Content of $url"
}

fun main() = runBlocking {
    val urls = listOf(
        "https://example.com/file1.txt",
        "https://example.com/file2.txt",
        "https://example.com/file3.txt",
        "https://example.com/file4.txt",
        "https://example.com/file5.txt"
    )

    // sequential
    println("=== Sequential ===")
    var start = System.currentTimeMillis()
    for (url in urls) {
        println(download(url))
    }
    println("Sequential took: ${System.currentTimeMillis() - start}ms\n")

    // parallel with async
    println("=== Parallel ===")
    start = System.currentTimeMillis()
    val deferreds = urls.map { url ->
        async { download(url) }
    }
    val results = deferreds.awaitAll()
    results.forEach { println(it) }
    println("Parallel took: ${System.currentTimeMillis() - start}ms")
}
