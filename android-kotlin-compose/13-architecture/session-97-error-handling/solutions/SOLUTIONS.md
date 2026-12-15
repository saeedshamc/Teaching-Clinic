# راه‌حل تمرین‌های جلسه ۹۷

## آسان

```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val exception: Throwable, val message: String) : Result<Nothing>()
    object Loading : Result<Nothing>()
}
```

```kotlin
class PatientNotFoundException(id: Int) : Exception("Patient $id not found")
```

```kotlin
when (val result = repository.getPatients()) {
    is Result.Success -> { /* handle success */ }
    is Result.Error -> { /* handle error */ }
    is Result.Loading -> { /* handle loading */ }
}
```

## متوسط

```kotlin
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)
```

## سخت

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
