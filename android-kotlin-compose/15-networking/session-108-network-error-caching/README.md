# جلسه ۱۰۸ — Error Handling و Caching شبکه

## اهداف یادگیری

- Sealed `Result` type برای error handling.
- Error classification — network errors، timeouts، unknown host.
- In-memory cache برای fallback.
- Repository pattern با cache.
- Retry با exponential backoff.
- Offline-first strategy.

## پیش‌نیازها

- جلسهٔ ۱۰۷ کامل شده باشد.
- Repository pattern را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Sealed Result Type

```kotlin
sealed interface Result<out T> {
    data class Success<T>(val data: T) : Result<T>
    data class Error(val message: String, val cause: Throwable? = null) : Result<Nothing>
    data object Loading : Result<Nothing>
}
```

### Usage

```kotlin
when (val result = repository.getPosts()) {
    is Result.Success -> showPosts(result.data)
    is Result.Error -> showError(result.message)
    Result.Loading -> showLoading()
}
```

---

## بخش ۲ — Error Classification

```kotlin
fun classifyError(e: Throwable): String = when (e) {
    is UnknownHostException -> "No internet connection"
    is SocketTimeoutException -> "Request timed out"
    is IOException -> "Network error: ${e.message}"
    else -> "Unexpected error: ${e.message}"
}
```

---

## بخش ۳ — In-Memory Cache

```kotlin
class PostCache {
    private val cache = mutableMapOf<String, List<Post>>()

    fun get(key: String): List<Post>? = cache[key]
    fun put(key: String, posts: List<Post>) {
        cache[key] = posts
    }
    fun clear() = cache.clear()
}
```

---

## بخش ۴ — Repository with Cache

```kotlin
class PostRepository(
    private val api: PostApi,
    private val cache: PostCache = PostCache()
) {
    suspend fun getPosts(): Result<List<Post>> {
        return try {
            val posts = api.getPosts()
            cache.put("posts", posts)
            Result.Success(posts)
        } catch (e: Exception) {
            val cached = cache.get("posts")
            if (cached != null) {
                Result.Success(cached)
            } else {
                Result.Error(classifyError(e), e)
            }
        }
    }
}
```

---

## بخش ۵ — Retry with Exponential Backoff

```kotlin
suspend fun <T> withRetry(
    times: Int = 3,
    initialDelay: Long = 100,
    block: suspend () -> T
): T {
    var currentDelay = initialDelay
    repeat(times - 1) {
        try {
            return block()
        } catch (e: Exception) {
            delay(currentDelay)
            currentDelay *= 2
        }
    }
    return block()
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget error handling | همیشه `try-catch` یا `Result` |
| generic error message | `classifyError` برای specific messages |
| forget cache fallback | cache را برای offline استفاده کنید |
| retry بدون limit | `maxRetries` و exponential backoff |
| cache بدون expiration | TTL برای cache اضافه کنید |

---

## جمع‌بندی

در این جلسه `Result` type، error classification، cache و retry را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-109-offline-first-network/` — Offline-First
