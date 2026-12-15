# جلسه ۱۶ — Data Class، Sealed Class و Enum

## اهداف یادگیری

- `data class` و قابلیت‌های خودکار آن (equals, hashCode, toString, copy, componentN) را بشناسید.
- `sealed class` و `sealed interface` را برای مدل‌سازی state بفهمید.
- `enum class` و enum با property/method را یاد بگیرید.
- الگوهای واقعی: Result، UiState، Error handling با sealed.

## پیش‌نیازها

- جلسهٔ ۱۵ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — Data Class

```kotlin
data class User(val id: Int, val name: String, val email: String)
```

خودکار تولید می‌شود:
- `equals()` / `hashCode()` — بر اساس مقادیر propertyها
- `toString()` — `User(id=1, name=Saeed, email=...)`
- `componentN()` — برای destructuring
- `copy()` — کپی با تغییر بعضی فیلدها

```kotlin
val u1 = User(1, "Saeed", "s@x.com")
val u2 = User(1, "Saeed", "s@x.com")
println(u1 == u2)   // true — مقایسه بر اساس مقدار

val (id, name, email) = u1   // destructuring
println("$id $name $email")

val u3 = u1.copy(email = "new@x.com")  // copy با تغییر
```

### محدودیت‌ها
- حداقل یک پارامتر در primary constructor
- همه باید `val` یا `var` باشند
- نمی‌تواند `sealed`, `open`, `abstract`, `inner` باشد (قبل از Kotlin 1.1 data نمی‌توانست abstract باشد)

---

## بخش ۲ — copy و Destructuring

```kotlin
data class Point(val x: Int, val y: Int)

val p = Point(1, 2)
val p2 = p.copy(x = 10)          // Point(10, 2)
val (x, y) = p                   // component1, component2
```

---

## بخش ۳ — Enum Class

```kotlin
enum class Color { RED, GREEN, BLUE }

val c = Color.RED
println(c.name)      // RED
println(c.ordinal)   // 0
```

### Enum با Property و Method

```kotlin
enum class HttpStatus(val code: Int, val description: String) {
    OK(200, "OK"),
    NOT_FOUND(404, "Not Found"),
    SERVER_ERROR(500, "Server Error");

    fun isSuccess() = code in 200..299
}

val status = HttpStatus.OK
println(status.code)        // 200
println(status.isSuccess()) // true
```

### Enum با when

```kotlin
when (color) {
    Color.RED -> println("Red")
    Color.GREEN -> println("Green")
    Color.BLUE -> println("Blue")
    // بدون else چون enum exhaustive است
}
```

---

## بخش ۴ — Sealed Class

`sealed class` برای مدل‌سازی چند نوع محدود — همهٔ subclassها باید در همان فایل (Kotlin 1.1+) یا همان ماژول/پکیج (Kotlin 1.5+) باشند.

```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String, val cause: Throwable? = null) : Result<Nothing>()
    object Loading : Result<Nothing>()
}
```

استفاده با `when` (exhaustive — compiler همهٔ حالت‌ها را چک می‌کند):

```kotlin
fun handle(result: Result<String>) {
    when (result) {
        is Result.Success -> println("Data: ${result.data}")
        is Result.Error -> println("Error: ${result.message}")
        Result.Loading -> println("Loading...")
    }
}
```

### Sealed Interface (Kotlin 1.5+)

```kotlin
sealed interface UiState {
    data class Success(val data: List<Item>) : UiState
    data class Error(val message: String) : UiState
    object Loading : UiState
}
```

`sealed interface` انعطاف بیشتری دارد — class می‌تواند چند interface را implement کند.

---

## بخش ۵ — الگوی واقعی: UiState

```kotlin
sealed interface UiState<out T> {
    object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}

// استفاده در ViewModel
val state: StateFlow<UiState<List<User>>> = ...
```

این الگو در Compose/Android بسیار رایج است.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| data class بدون val/var در constructor | `data class User(val name: String)` |
| enum بدون `when` exhaustive | `when` روی enum بدون else هم کار می‌کند |
| sealed class با subclass در فایل دیگر | Kotlin 1.5+ اجازه می‌دهد ولی بهتر است همان ماژول باشد |
| `object Loading : Result<Nothing>` | برای state بدون داده از `object` استفاده کنید |

---

## جمع‌بندی

در این جلسه data class، enum class و sealed class/interface را یاد گرفتید — ابزارهای اصلی مدل‌سازی داده در Kotlin.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-17-interfaces-delegation/` — Interface و Delegation
