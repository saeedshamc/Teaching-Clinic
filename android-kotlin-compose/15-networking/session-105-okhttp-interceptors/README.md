# جلسه ۱۰۵ — OkHttp و Interceptor

## اهداف یادرسی

- OkHttpClient را سفارشی کنید — timeout، cache، connection pool.
- `HttpLoggingInterceptor` برای debug.
- Custom `Interceptor` برای auth، retry، monitoring.
- Application Interceptor در برابر Network Interceptor.
- Cache برای offline responses.

## پیش‌نیازها

- جلسهٔ ۱۰۴ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — OkHttpClient Basics

```kotlin
val client = OkHttpClient.Builder()
    .connectTimeout(30, TimeUnit.SECONDS)
    .readTimeout(30, TimeUnit.SECONDS)
    .writeTimeout(30, TimeUnit.SECONDS)
    .build()
```

### Direct Request

```kotlin
suspend fun fetchData(): String = withContext(Dispatchers.IO) {
    val request = Request.Builder()
        .url("https://jsonplaceholder.typicode.com/posts/1")
        .get()
        .build()
    client.newCall(request).execute().use { response ->
        if (response.isSuccessful) {
            response.body?.string() ?: "Empty"
        } else {
            "Error: ${response.code}"
        }
    }
}
```

---

## بخش ۲ — HttpLoggingInterceptor

```kotlin
.addInterceptor(
    HttpLoggingInterceptor().apply {
        level = HttpLoggingInterceptor.Level.BODY
    }
)
```

| Level | چه چیزی log می‌شود |
|---|---|
| `NONE` | هیچ‌چیز |
| `BASIC` | Request/Response line |
| `HEADERS` | Headers |
| `BODY` | Headers + Body |

---

## بخش ۳ — Custom Interceptors

### Auth Interceptor

```kotlin
class AuthInterceptor(private val token: String) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request().newBuilder()
            .addHeader("Authorization", "Bearer $token")
            .build()
        return chain.proceed(request)
    }
}
```

### Retry Interceptor

```kotlin
class RetryInterceptor(private val maxRetries: Int = 3) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        var lastException: Exception? = null
        repeat(maxRetries) {
            try {
                return chain.proceed(chain.request())
            } catch (e: Exception) {
                lastException = e
            }
        }
        throw lastException ?: Exception("Request failed")
    }
}
```

### Monitoring Interceptor

```kotlin
class MonitoringInterceptor : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request()
        val startTime = System.currentTimeMillis()

        val response = chain.proceed(request)

        val duration = System.currentTimeMillis() - startTime
        Log.d("Network", "${request.url} took ${duration}ms")

        return response
    }
}
```

---

## بخش ۴ — Application vs Network Interceptor

| | Application Interceptor | Network Interceptor |
|---|---|---|
| `addInterceptor` | ✅ | ❌ |
| `addNetworkInterceptor` | ❌ | ✅ |
| Retry | ✅ | ❌ |
| Cache | ❌ | ✅ |
| Redirects | ✅ | ❌ |

```kotlin
OkHttpClient.Builder()
    .addInterceptor(AuthInterceptor("token"))        // Application
    .addNetworkInterceptor(CacheInterceptor())       // Network
    .build()
```

---

## بخش ۵ — Cache

```kotlin
val cacheSize = 10 * 1024 * 1024 // 10 MB
val cache = Cache(File(context.cacheDir, "http_cache"), cacheSize.toLong())

val client = OkHttpClient.Builder()
    .cache(cache)
    .addNetworkInterceptor(CacheInterceptor())
    .build()
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `Dispatchers.IO` | Network calls در IO dispatcher |
| `addInterceptor` برای cache | `addNetworkInterceptor` برای cache |
| forget timeout | همیشه timeout تنظیم کنید |
| `Level.BODY` در production | فقط در debug استفاده کنید |
| retry بدون limit | `maxRetries` تنظیم کنید |

---

## جمع‌بندی

در این جلسه OkHttpClient، interceptors، logging، retry و cache را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-106-ktor-client/` — Ktor Client
