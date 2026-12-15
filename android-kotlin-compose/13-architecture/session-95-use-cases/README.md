# جلسه ۹۵ — Use Case

## اهداف یادگیری

- Use Case pattern را بشناسید — single responsibility برای business logic.
- `invoke` operator برای clean API.
- Multiple use cases برای different operations.
- Use case injection در ViewModel.

## پیش‌نیازها

- جلسهٔ ۹۴ کامل شده باشد.
- Repository pattern را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Use Cases؟

Use Cases (یا Interactors) business logic را encapsulate می‌کنند:

- Single responsibility — هر use case یک operation
- Testable — بدون Android dependencies
- Reusable — بین ViewModels share می‌شوند
- Clean architecture — separation of concerns

---

## بخش ۲ — Basic Use Case

```kotlin
class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> {
        return repository.getPatients()
    }
}

class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int): Patient {
        val patient = Patient(id = repository.getNextId(), name = name, age = age)
        repository.addPatient(patient)
        return patient
    }
}
```

### invoke Operator

```kotlin
// Instead of:
getPatientsUseCase.execute()

// Use:
getPatientsUseCase()  // invoke operator
```

---

## بخش ۳ — Use Cases with Parameters

```kotlin
class GetPatientByIdUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(id: Int): Patient? {
        return repository.getPatientById(id)
    }
}

class SearchPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(query: String): List<Patient> {
        return repository.getPatients().filter { it.name.contains(query, ignoreCase = true) }
    }
}

class DeletePatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(id: Int) {
        repository.deletePatient(id)
    }
}
```

---

## بخش ۴ — ViewModel with Use Cases

```kotlin
class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val addPatientUseCase: AddPatientUseCase,
    private val deletePatientUseCase: DeletePatientUseCase,
    private val searchPatientsUseCase: SearchPatientsUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        loadPatients()
    }

    private fun loadPatients() {
        viewModelScope.launch {
            val patients = getPatientsUseCase()
            _uiState.update { it.copy(patients = patients, filteredPatients = patients) }
        }
    }

    fun addPatient(name: String, age: Int) {
        viewModelScope.launch {
            addPatientUseCase(name, age)
            loadPatients()
        }
    }

    fun search(query: String) {
        viewModelScope.launch {
            val results = if (query.isBlank()) {
                getPatientsUseCase()
            } else {
                searchPatientsUseCase(query)
            }
            _uiState.update { it.copy(filteredPatients = results, searchQuery = query) }
        }
    }
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| business logic در ViewModel | Use cases برای business logic |
| multiple operations در یک use case | single responsibility |
| forget `invoke` operator | `invoke` برای clean API |
| use case بدون repository | repository برای data access |
| heavy use case در composable | ViewModel برای UI logic |

---

## جمع‌بندی

در این جلسه Use Case pattern، `invoke` operator، multiple use cases و ViewModel integration را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-96-clean-architecture-android/` — Clean Architecture روی Android
