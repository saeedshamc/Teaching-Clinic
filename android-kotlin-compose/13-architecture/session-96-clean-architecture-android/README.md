# جلسه ۹۶ — Clean Architecture روی Android

## اهداف یادگیری

- Clean Architecture layers را بشناسید — domain, data, presentation.
- Dependency rule را درک کنید — inner layers بدون Android dependencies.
- Repository interface در domain، implementation در data.
- Use cases در domain layer.
- Package structure برای clean architecture.

## پیش‌نیازها

- جلسهٔ ۹۵ کامل شده باشد.
- MVVM، Repository و Use Cases را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Clean Architecture Layers

```
┌─────────────────────────────────────┐
│         PRESENTATION LAYER          │
│   (UI, ViewModel, UiState)          │
├─────────────────────────────────────┤
│           DOMAIN LAYER              │
│   (Models, Use Cases, Interfaces)   │
├─────────────────────────────────────┤
│            DATA LAYER               │
│   (Repositories, DataSources)       │
└─────────────────────────────────────┘
```

### Dependency Rule

- Inner layers (domain) بدون Android dependencies
- Outer layers (data, presentation) به inner layers depend می‌کنند
- Inner layers هرگز به outer layers depend نمی‌کنند

---

## بخش ۲ — Domain Layer

### Models

```kotlin
data class Patient(val id: Int, val name: String, val age: Int)
```

### Repository Interface

```kotlin
interface PatientRepository {
    suspend fun getPatients(): List<Patient>
    suspend fun getPatientById(id: Int): Patient?
    suspend fun addPatient(patient: Patient)
    suspend fun deletePatient(id: Int)
}
```

### Use Cases

```kotlin
class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> = repository.getPatients()
}

class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int): Patient {
        val patient = Patient(id = System.currentTimeMillis().toInt(), name = name, age = age)
        repository.addPatient(patient)
        return patient
    }
}
```

---

## بخش ۳ — Data Layer

### Repository Implementation

```kotlin
class LocalPatientRepository : PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28)
    )

    override suspend fun getPatients(): List<Patient> = patients.toList()

    override suspend fun getPatientById(id: Int): Patient? = patients.find { it.id == id }

    override suspend fun addPatient(patient: Patient) {
        patients.add(patient)
    }

    override suspend fun deletePatient(id: Int) {
        patients.removeAll { it.id == id }
    }
}
```

---

## بخش ۴ — Presentation Layer

### UiState

```kotlin
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)
```

### ViewModel

```kotlin
class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val addPatientUseCase: AddPatientUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        loadPatients()
    }

    private fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true) }
            try {
                val patients = getPatientsUseCase()
                _uiState.update { it.copy(patients = patients, isLoading = false) }
            } catch (e: Exception) {
                _uiState.update { it.copy(error = e.message, isLoading = false) }
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        viewModelScope.launch {
            addPatientUseCase(name, age)
            loadPatients()
        }
    }
}
```

---

## بخش ۵ — Package Structure

```
app/src/main/java/com/example/app/
├── domain/
│   ├── model/
│   │   └── Patient.kt
│   ├── repository/
│   │   └── PatientRepository.kt
│   └── usecase/
│       ├── GetPatientsUseCase.kt
│       └── AddPatientUseCase.kt
├── data/
│   └── repository/
│       └── LocalPatientRepository.kt
└── presentation/
    ├── ui/
    │   └── PatientsScreen.kt
    └── viewmodel/
        └── PatientsViewModel.kt
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| Android imports در domain | domain بدون Android dependencies |
| data layer در ViewModel | repository interface در domain |
| business logic در UI | use cases در domain |
| forget dependency rule | inner layers بدون outer dependencies |
| single module برای clean architecture | multi-module برای larger apps |

---

## جمع‌بندی

در این جلسه Clean Architecture layers، dependency rule، repository interface و package structure را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-97-error-handling/` — Error Handling
