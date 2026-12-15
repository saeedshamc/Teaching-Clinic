# راه‌حل تمرین‌های جلسه ۱۰۸

## آسان

```kotlin
sealed interface Result<out T> {
    data class Success<T>(val data: T) : Result<T>
    data class Error(val message: String) : Result<Nothing>
    data object Loading : Result<Nothing>
}
```

## متوسط

```kotlin
class PostRepository(private val api: PostApi, private val cache: PostCache) {
    suspend fun getPosts(): Result<List<Post>> {
        return try {
            val posts = api.getPosts()
            cache.put("posts", posts)
            Result.Success(posts)
        } catch (e: Exception) {
            val cached = cache.get("posts")
            if (cached != null) Result.Success(cached)
            else Result.Error(classifyError(e))
        }
    }
}
```

## سخت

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
