# راه‌حل تمرین‌های جلسه ۱۰۷

## آسان

```kotlin
@Serializable
data class User(val id: Int, val name: String)

val json = Json.encodeToString(User.serializer(), user)
val decoded = Json.decodeFromString<User>(json)
```

## متوسط

```kotlin
@Serializable
data class Product(
    @SerialName("product_id") val id: Int,
    @SerialName("product_name") val name: String
)

@Serializable
data class Address(val street: String, val city: String)
@Serializable
data class Patient(val id: Int, val name: String, val address: Address)
```

## سخت

```kotlin
@Serializable
sealed class ApiResponse {
    @Serializable
    @SerialName("success")
    data class Success(val data: String) : ApiResponse()

    @Serializable
    @SerialName("error")
    data class Error(val message: String) : ApiResponse()
}

val json = Json { ignoreUnknownKeys = true; prettyPrint = true }
```
