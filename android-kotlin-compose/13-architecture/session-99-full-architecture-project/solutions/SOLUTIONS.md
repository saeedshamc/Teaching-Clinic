# راه‌حل تمرین‌های جلسه ۹۹

## آسان

```kotlin
// domain/
data class Patient(val id: Int, val name: String, val age: Int)
interface PatientRepository { /* ... */ }
class GetPatientsUseCase(private val repo: PatientRepository) { /* ... */ }
```

```kotlin
// data/
class LocalPatientRepository : PatientRepository { /* ... */ }
```

```kotlin
// presentation/
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)
class PatientsViewModel(/* use cases */) : ViewModel() { /* ... */ }
```

## متوسط

```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String) : Result<Nothing>()
}
```

## سخت

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides
    fun providePatientRepository(): PatientRepository = LocalPatientRepository()
}
```
