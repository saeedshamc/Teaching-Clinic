# جلسه ۱۰۷ — kotlinx.serialization

## اهداف یادگیری

- `@Serializable` و `@SerialName` را بشناسید.
- `Json.encodeToString` و `Json.decodeFromString`.
- `Json` configuration — `ignoreUnknownKeys`، `prettyPrint`، `encodeDefaults`.
- Nested objects و collections.
- Sealed classes برای polymorphic serialization.
- `@JsonNames` برای multiple names.

## پیش‌نیازها

- جلسهٔ ۱۰۶ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Basic Serialization

```kotlin
@Serializable
data class User(
    val id: Int,
    val name: String,
    val email: String? = null
)

val json = Json.encodeToString(User.serializer(), user)
val decoded = Json.decodeFromString<User>(json)
```

---

## بخش ۲ — Json Configuration

```kotlin
val json = Json {
    ignoreUnknownKeys = true    // ignore extra fields
    prettyPrint = true          // formatted output
    encodeDefaults = true       // include default values
    isLenient = true            // accept unquoted strings
    coerceInputValues = true    // use default for wrong types
}
```

---

## بخش ۳ — Custom Names

```kotlin
@Serializable
data class Product(
    @SerialName("product_id")
    val id: Int,
    @SerialName("product_name")
    val name: String,
    @JsonNames("price", "cost")
    val price: Double
)
```

| Annotation | کاربرد |
|---|---|
| `@SerialName` | Custom name برای field |
| `@JsonNames` | Multiple acceptable names |
| `@Required` | Field must be present |
| `@Transient` | Skip serialization |

---

## بخش ۴ — Nested Objects

```kotlin
@Serializable
data class Address(
    val street: String,
    val city: String,
    val country: String
)

@Serializable
data class Patient(
    val id: Int,
    val name: String,
    val address: Address,
    val tags: List<String> = emptyList()
)
```

---

## بخش ۵ — Sealed Classes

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

// JSON: {"type": "success", "data": "OK"}
val response = Json.decodeFromString<ApiResponse>(json)
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `@Serializable` | برای serialization لازم است |
| forget `Json` config | `ignoreUnknownKeys` برای flexible JSON |
| `encodeToString` بدون serializer | `User.serializer()` یا reified |
| forget `@SerialName` | برای custom JSON keys |
| nullable بدون default | `val email: String? = null` |

---

## جمع‌بندی

در این جلسه kotlinx.serialization، `@Serializable`، `@SerialName`، `Json` config و sealed classes را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-108-network-error-caching/` — Error Handling و Caching
