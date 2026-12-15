# راه‌حل تمرین‌های جلسه ۱۰۴

## آسان

```kotlin
@Serializable
data class Post(
    val userId: Int,
    val id: Int,
    val title: String,
    val body: String
)

interface PostApi {
    @GET("posts")
    suspend fun getPosts(): List<Post>
}
```

## متوسط

```kotlin
val api: PostApi by lazy {
    Retrofit.Builder()
        .baseUrl("https://jsonplaceholder.typicode.com/")
        .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))
        .build()
        .create(PostApi::class.java)
}
```

## سخت

```kotlin
@GET("posts/{id}")
suspend fun getPost(@Path("id") id: Int): Post

@GET("posts")
suspend fun getPostsByUser(@Query("userId") userId: Int): List<Post>
```
