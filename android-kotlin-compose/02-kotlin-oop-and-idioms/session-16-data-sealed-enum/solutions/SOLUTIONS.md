# راه‌حل تمرین‌های جلسه ۱۶

## آسان

```kotlin
data class Book(val title: String, val author: String, val pages: Int)
val (title, author, pages) = book
enum class Direction { NORTH, SOUTH, EAST, WEST }
val newUser = user.copy(name = "New")
```

## متوسط

### ۴. enum با property
```kotlin
enum class Planet(val mass: Double) {
    MERCURY(0.33), VENUS(0.87), EARTH(1.0), MARS(0.38)
}
```

### ۵. sealed
```kotlin
sealed class PaymentResult {
    data class Success(val receipt: String) : PaymentResult()
    data class Error(val message: String) : PaymentResult()
    object Pending : PaymentResult()
}
```

## سخت

### ۶. UiState
```kotlin
sealed interface UiState<out T> {
    object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}
```

### ۷. when بدون else
```kotlin
fun render(state: UiState<List<String>>) = when (state) {
    is UiState.Loading -> "Loading..."
    is UiState.Success -> "${state.data.size} items"
    is UiState.Error -> "Error: ${state.message}"
}
```
