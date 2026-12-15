# جلسه ۱۰۶ — Ktor Client

## اهداف یادگیری

- Ktor Client را راه‌اندازی کنید — `HttpClient`، `Android` engine.
- `ContentNegotiation` با kotlinx.serialization.
- `GET`، `POST`، `PUT`، `DELETE` requests.
- `@Serializable` models برای Ktor.
- Ktor در برابر Retrofit — مقایسه.

## پیش‌نیازها

- جلسهٔ ۱۰۵ کامل شده باشد.
- kotlinx.serialization را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
// libs.versions.toml
ktor = "2.3.12"
kotlinx-serialization = "1.7.3"

[libraries]
ktor-client-android = { group = "io.ktor", name = "ktor-client-android", version.ref = "ktor" }
ktor-client-content-negotiation = { group = "io.ktor", name = "ktor-client-content-negotiation", version.ref = "ktor" }
ktor-serialization-kotlinx-json = { group = "io.ktor", name = "ktor-serialization-kotlinx-json", version.ref = "ktor" }
kotlinx-serialization-json = { group = "org.jetbrains.kotlinx", name = "kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
```

---

## بخش ۲ — HttpClient Setup

```kotlin
val client = HttpClient(Android) {
    install(ContentNegotiation) {
        json(Json {
            ignoreUnknownKeys = true
            prettyPrint = true
        })
    }
}
```

### Engineها

| Engine | کاربرد |
|---|---|
| `Android` | Android apps (OkHttp-based) |
| `CIO` | Lightweight, coroutine-based |
| `OkHttp` | OkHttp engine |
| `Darwin` | iOS/macOS |

---

## بخش ۳ — Requests

### GET

```kotlin
suspend fun getPosts(): List<Post> {
    return client.get("https://jsonplaceholder.typicode.com/posts") {
        header(HttpHeaders.Accept, "application/json")
    }.body()
}
```

### POST

```kotlin
suspend fun createPost(post: Post): Post {
    return client.post("https://jsonplaceholder.typicode.com/posts") {
        contentType(ContentType.Application.Json)
        setBody(post)
    }.body()
}
```

### PUT/DELETE

```kotlin
suspend fun updatePost(id: Int, post: Post): Post {
    return client.put("https://jsonplaceholder.typicode.com/posts/$id") {
        contentType(ContentType.Application.Json)
        setBody(post)
    }.body()
}

suspend fun deletePost(id: Int) {
    client.delete("https://jsonplaceholder.typicode.com/posts/$id")
}
```

### Query Parameters

```kotlin
suspend fun getPostsByUser(userId: Int): List<Post> {
    return client.get("https://jsonplaceholder.typicode.com/posts") {
        parameter("userId", userId)
    }.body()
}
```

---

## بخش ۴ — Response Handling

```kotlin
val response = client.get("https://jsonplaceholder.typicode.com/posts/1")
if (response.status.isSuccess()) {
    val post: Post = response.body()
} else {
    val error = response.bodyAsText()
}
```

---

## بخش ۵ — Ktor در برابر Retrofit

| ویژگی | Retrofit | Ktor |
|---|---|---|
| Type-safe API | ✅ annotations | ❌ manual |
| Kotlin-first | نه | بله |
| Multiplatform | نه | بله |
| Learning curve | ملایم‌تر | تندتر |
| Flexibility | کمتر | بیشتر |
| Interceptors | OkHttp | Ktor plugins |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `ContentNegotiation` | برای JSON parsing لازم است |
| forget `ignoreUnknownKeys` | برای flexible JSON |
| `body()` بدون type | type را مشخص کنید |
| main thread call | همیشه در coroutine |
| forget `contentType` | برای POST/PUT لازم است |

---

## جمع‌بندی

در این جلسه Ktor Client، `HttpClient`، `ContentNegotiation` و requests مختلف را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-107-kotlinx-serialization/` — kotlinx.serialization
