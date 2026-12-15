# راه‌حل تمرین‌های جلسه ۱۰۶

## آسان

```kotlin
val client = HttpClient(Android) {
    install(ContentNegotiation) {
        json(Json { ignoreUnknownKeys = true })
    }
}
```

## متوسط

```kotlin
suspend fun getPosts(): List<Post> {
    return client.get("https://jsonplaceholder.typicode.com/posts") {
        header(HttpHeaders.Accept, "application/json")
    }.body()
}

suspend fun createPost(post: Post): Post {
    return client.post("https://jsonplaceholder.typicode.com/posts") {
        contentType(ContentType.Application.Json)
        setBody(post)
    }.body()
}
```

## سخت

```kotlin
val client = HttpClient(Android) {
    install(Logging) {
        logger = Logger.DEFAULT
        level = LogLevel.ALL
    }
}
```
