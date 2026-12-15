# جلسه ۹۴ — Repository Pattern

## اهداف یادگیری

- Repository pattern را بشناسید — single source of truth.
- `LocalDataSource` و `RemoteDataSource` را پیاده کنید.
- Caching strategy با local/remote fallback.
- Manual DI با ViewModel factory.

## پیش‌نیازها

- جلسهٔ ۹۳ کامل شده باشد.
- MVVM و UDF را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Repository؟

Repository به عنوان single source of truth:

- ViewModel بدون دانستن data source کار می‌کند
- Data sources را abstract می‌کند (local/remote)
- Caching و error handling را مدیریت می‌کند
- Easy to test و swap implementations

---

## بخش ۲ — Data Sources

### Local Data Source

```kotlin
class LocalPatientDataSource {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28)
    )

    fun getPatients(): List<Patient> = patients.toList()
    fun addPatient(patient: Patient) { patients.add(patient) }
    fun getPatient(id: Int): Patient? = patients.find { it.id == id }
}
```

### Remote Data Source

```kotlin
class RemotePatientDataSource {
    suspend fun fetchPatients(): List<Patient> {
        delay(1000) // simulate network
        return listOf(
            Patient(3, "حسین کریمی", 42),
            Patient(4, "سارا احمدی", 31)
        )
    }
}
```

---

## بخش ۳ — Repository

```kotlin
class PatientRepository(
    private val localDataSource: LocalPatientDataSource,
    private val remoteDataSource: RemotePatientDataSource
) {
    private val _patients = MutableStateFlow<List<Patient>>(emptyList())
    val patients: StateFlow<List<Patient>> = _patients.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    init {
        loadPatients()
    }

    fun loadPatients() {
        viewModelScope.launch {
            _isLoading.value = true
            try {
                val remotePatients = remoteDataSource.fetchPatients()
                _patients.value = remotePatients
                remotePatients.forEach { localDataSource.addPatient(it) }
            } catch (e: Exception) {
                _patients.value = localDataSource.getPatients()
            }
            _isLoading.value = false
        }
    }

    fun addPatient(patient: Patient) {
        localDataSource.addPatient(patient)
        _patients.update { it + patient }
    }
}
```

---

## بخش ۴ — ViewModel with Repository

```kotlin
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class PatientsViewModel(
    private val repository: PatientRepository
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.patients.collect { patients ->
                _uiState.update { it.copy(patients = patients) }
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        repository.addPatient(Patient(id = nextId(), name = name, age = age))
    }
}
```

---

## بخش ۵ — Manual DI

```kotlin
class PatientsViewModelFactory(
    private val repository: PatientRepository
) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(PatientsViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return PatientsViewModel(repository) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}

// Usage
val viewModel: PatientsViewModel = viewModel(factory = viewModelFactory)
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| ViewModel بدون repository | Repository برای data access |
| forget `asStateFlow()` | `asStateFlow()` برای read-only |
| heavy work در repository | repository برای data only |
| forget caching strategy | local/remote fallback |
| manual DI در composable | factory برای ViewModel |

---

## جمع‌بندی

در این جلسه Repository pattern، data sources، caching strategy و manual DI را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-95-use-cases/` — Use Case
