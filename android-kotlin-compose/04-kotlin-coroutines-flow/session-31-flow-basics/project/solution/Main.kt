import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

data class News(val id: Int, val title: String, val source: String, val category: String)

fun newsFeed(): Flow<News> = flow {
    val news = listOf(
        News(1, "Breaking: Tech breakthrough", "TechDaily", "tech"),
        News(2, "Sports: Championship final", "SportsNow", "sports"),
        News(3, "Weather: Storm warning", "WeatherPro", "weather"),
        News(4, "Politics: New policy announced", "PoliticsDaily", "politics"),
        News(5, "Tech: AI advances", "TechDaily", "tech"),
        News(6, "Sports: Transfer news", "SportsNow", "sports")
    )
    for (item in news) {
        emit(item)
        delay(300)
    }
}

fun main() = runBlocking {
    println("=== All News ===")
    newsFeed().collect { news ->
        println("[${news.category}] ${news.title} (${news.source})")
    }

    println("\n=== Tech News Only ===")
    newsFeed()
        .filter { it.category == "tech" }
        .collect { println("${it.title} (${it.source})") }

    println("\n=== First 3 News ===")
    newsFeed()
        .take(3)
        .collect { println("${it.id}. ${it.title}") }
}
