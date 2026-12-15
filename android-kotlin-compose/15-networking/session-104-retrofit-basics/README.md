# جلسه ۱۰۴ — Retrofit مبانی

## اهداف یادگیری

- Retrofit را راه‌اندازی کنید — dependencies، `Retrofit.Builder`، `baseUrl`.
- `@GET`، `@POST`، `@PUT`، `@DELETE` annotations.
- `@Path` و `@Query` برای dynamic endpoints.
- kotlinx.serialization برای JSON parsing.
- suspend functions برای async calls.
- OkHttp Client برای Retrofit.

## پیش‌نیازها

- جلسهٔ ۱۰۳ کامل شده باشد.
- Coroutines و Flow را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
// libs.versions.toml
retrofit = "2.11.0"
kotlinx-serialization = "1.7.3"
retrofit-kotlinx = "1.0.0"

[libraries]
retrofit = { group = "com.squareup.retrofit2", name = "retrofit", version.ref = "retrofit" }
retrofit-kotlinx-serialization = { group = "com.jakewharton.retrofit", name = "retrofit2-kotlinx-serialization-converter", version.ref = "retrofit-kotlinx" }
kotlinx-serialization-json = { group = "org.jetbrains.kotlinx", name = "kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
```

```kotlin
// app/build.gradle.kts
plugins {
    alias(libs.plugins.kotlin.serialization)
}
dependencies {
    implementation(libs.retrofit)
    implementation(libs.retrofit.kotlinx.serialization)
    implementation(libs.kotlinx.serialization.json)
}
```

### AndroidManifest.xml

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

---

## بخش ۲ — Data Models

```kotlin
@Serializable
data class Post(
    val userId: Int,
    val id: Int,
    val title: String,
    val body: String
)
```

---

## بخش ۳ — API Interface

```kotlin
interface PostApi {
    @GET("posts")
    suspend fun getPosts(): List<Post>

    @GET("posts/{id}")
    suspend fun getPost(@Path("id") id: Int): Post

    @GET("posts")
    suspend fun getPostsByUser(@Query("userId") userId: Int): List<Post>

    @POST("posts")
    suspend fun createPost(@Body post: Post): Post

    @PUT("posts/{id}")
    suspend fun updatePost(@Path("id") id: Int, @Body post: Post): Post

    @DELETE("posts/{id}")
    suspend fun deletePost(@Path("id") id: Int)
}
```

| Annotation | کاربرد |
|---|---|
| `@GET` | HTTP GET |
| `@POST` | HTTP POST |
| `@PUT` | HTTP PUT |
| `@DELETE` | HTTP DELETE |
| `@Path` | Path parameter |
| `@Query` | Query parameter |
| `@Body` | Request body |
| `@Header` | Header parameter |
| `@Url` | Dynamic URL |

---

## بخش ۴ — Retrofit Client

```kotlin
object RetrofitClient {
    private const val BASE_URL = "https://jsonplaceholder.typicode.com/"

    val api: PostApi by lazy {
        val client = OkHttpClient.Builder().build()
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .client(client)
            .addConverterFactory(
                kotlinx.serialization.json.Json.asConverterFactory("application/json".toMediaType())
            )
            .build()
            .create(PostApi::class.java)
    }
}
```

---

## بخش 5 — ViewModel

```kotlin
class PostsViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(PostsUiState())
    val uiState: StateFlow<PostsUiState> = _uiState.asStateFlow()

    init {
        loadPosts()
    }

    fun loadPosts() {
        viewModelScope.launch {
            _uiState.value = PostsUiState(isLoading = true)
            try {
                val posts = RetrofitClient.api.getPosts()
                _uiState.value = PostsUiState(posts = posts)
            } catch (e: Exception) {
                _uiState.value = PostsUiState(error = e.message)
            }
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget INTERNET permission | `<uses-permission android:name="android.permission.INTERNET" />` |
| `baseUrl` بدون `/` | همیشه با `/` ختم شود |
| forget `suspend` | برای coroutine-friendly API |
| forget `@Serializable` | برای kotlinx.serialization لازم است |
| `Json.asConverterFactory` | باید `MediaType` باشد |
| main thread call | همیشه در coroutine یا background |

---

## جمع‌بندی

در این جلسه Retrofit مبانی، API interface، `@Path`/`@Query` و kotlinx.serialization را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-105-okhttp-interceptors/` — OkHttp و Interceptor
