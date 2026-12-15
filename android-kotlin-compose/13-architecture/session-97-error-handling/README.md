# جلسه ۹۷ — Error Handling

## اهداف یادگیری

- `Result` sealed class برای success/error/loading states.
- Custom exceptions برای domain errors.
- `when` expression برای Result handling.
- Error state در UiState.
- User-friendly error messages.

## پیش‌نیازها

- جلسهٔ ۹۶ کامل شده باشد.
- Clean Architecture را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Result Type

```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val exception: Throwable, val message: String = exception.message ?: "Unknown error") : Result<Nothing>()
    object Loading : Result<Nothing>()
}
```

### چرا Result؟

- Type-safe error handling
- Explicit states — success/error/loading
- No exceptions for expected errors
- Easy to handle in UI

---

## بخش ۲ — Custom Exceptions

```kotlin
class PatientNotFoundException(id: Int) : Exception("Patient with id $id not found")
class InvalidPatientException(message: String) : Exception(message)
```

### Usage in Repository

```kotlin
suspend fun getPatientById(id: Int): Result<Patient> {
    return try {
        val patient = patients.find { it.id == id }
            ?: throw PatientNotFoundException(id)
        Result.Success(patient)
    } catch (e: PatientNotFoundException) {
        Result.Error(e, "بیمار یافت نشد")
    } catch (e: Exception) {
        Result.Error(e)
    }
}
```

---

## بخش ۳ — Handling Result in ViewModel

```kotlin
fun loadPatients() {
    viewModelScope.launch {
        _uiState.update { it.copy(isLoading = true, error = null) }
        when (val result = repository.getPatients()) {
            is Result.Success -> {
                _uiState.update {
                    it.copy(patients = result.data, isLoading = false, error = null)
                }
            }
            is Result.Error -> {
                _uiState.update {
                    it.copy(isLoading = false, error = result.message)
                }
            }
            is Result.Loading -> {
                _uiState.update { it.copy(isLoading = true) }
            }
        }
    }
}
```

---

## بخش ۴ — UiState with Error

```kotlin
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)
```

### Error Display in UI

```kotlin
if (uiState.error != null) {
    Text(
        text = uiState.error!!,
        color = MaterialTheme.colorScheme.error
    )
}
```

---

## بخش ۵ — Retry Mechanism

```kotlin
suspend fun <T> retry(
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

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| throw exceptions برای expected errors | `Result` type |
| forget `Result.Error` handling | handle all Result cases |
| generic error messages | user-friendly messages |
| forget error state در UiState | error field در UiState |
| heavy error handling در composable | ViewModel برای error logic |

---

## جمع‌بندی

در این جلسه `Result` sealed class، custom exceptions، `when` handling و error state در UiState را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-98-modularization/` — Modularization
