# جلسه ۹۹ — پروژه معماری کامل

## اهداف یادگیری

- یک اپ کامل با Clean Architecture بسازید.
- MVVM + Repository + Use Cases + UDF را ترکیب کنید.
- `Result` type برای error handling.
- `UiState` با loading/error/success states.
- Manual DI برای all layers.

## پیش‌نیازها

- جلسات ۹۲–۹۸ کامل شده باشد.
- همهٔ architecture concepts را بشناسید.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پروژه Full Architecture App

یک اپ بیماران کامل با features زیر بسازید:

- لیست بیماران با LazyColumn
- Add/Delete patient
- Loading و error states
- Validation در use cases
- Clean Architecture layers
- Manual DI

---

## بخش ۲ — Architecture Layers

### Domain Layer

```kotlin
data class Patient(val id: Int, val name: String, val age: Int, val phone: String)

sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String) : Result<Nothing>()
    object Loading : Result<Nothing>()
}

interface PatientRepository {
    suspend fun getPatients(): Result<List<Patient>>
    suspend fun addPatient(name: String, age: Int, phone: String): Result<Patient>
    suspend fun deletePatient(id: Int): Result<Unit>
}

class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): Result<List<Patient>> = repository.getPatients()
}
```

### Data Layer

```kotlin
class LocalPatientRepository : PatientRepository {
    private val patients = mutableListOf(/* ... */)

    override suspend fun getPatients(): Result<List<Patient>> {
        delay(500)
        return Result.Success(patients.toList())
    }

    override suspend fun addPatient(name: String, age: Int, phone: String): Result<Patient> {
        if (name.isBlank()) return Result.Error("نام الزامی است")
        if (age !in 1..120) return Result.Error("سن نامعتبر است")
        val patient = Patient(id = patients.size + 1, name = name, age = age, phone = phone)
        patients.add(patient)
        return Result.Success(patient)
    }
}
```

### Presentation Layer

```kotlin
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null,
    val successMessage: String? = null
)

class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val addPatientUseCase: AddPatientUseCase,
    private val deletePatientUseCase: DeletePatientUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            when (val result = getPatientsUseCase()) {
                is Result.Success -> _uiState.update {
                    it.copy(patients = result.data, isLoading = false)
                }
                is Result.Error -> _uiState.update {
                    it.copy(isLoading = false, error = result.message)
                }
                is Result.Loading -> _uiState.update { it.copy(isLoading = true) }
            }
        }
    }
}
```

---

## بخش ۳ — UI Implementation

```kotlin
@Composable
fun PatientsScreen(viewModel: PatientsViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()
    var name by remember { mutableStateOf("") }
    var age by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }

    Column {
        // Loading indicator
        if (uiState.isLoading) {
            CircularProgressIndicator()
        }

        // Error display
        uiState.error?.let { error ->
            Text(error, color = MaterialTheme.colorScheme.error)
        }

        // Success message
        uiState.successMessage?.let { msg ->
            Text(msg, color = MaterialTheme.colorScheme.primary)
        }

        // Add patient form
        OutlinedTextField(value = name, onValueChange = { name = it })
        OutlinedTextField(value = age, onValueChange = { age = it })
        OutlinedTextField(value = phone, onValueChange = { phone = it })
        Button(onClick = {
            viewModel.addPatient(name, age.toIntOrNull() ?: 0, phone)
        }) { Text("Add") }

        // Patients list
        LazyColumn {
            items(uiState.patients) { patient ->
                Card {
                    Text(patient.name)
                    Text("${patient.age} سال")
                    Button(onClick = { viewModel.deletePatient(patient.id) }) {
                        Text("Delete")
                    }
                }
            }
        }
    }
}
```

---

## بخش ۴ — Manual DI

```kotlin
val repository: PatientRepository = LocalPatientRepository()
val viewModel = PatientsViewModel(
    getPatientsUseCase = GetPatientsUseCase(repository),
    addPatientUseCase = AddPatientUseCase(repository),
    deletePatientUseCase = DeletePatientUseCase(repository)
)
```

> **نکته:** در session 101 با Hilt این را خودکار می‌کنیم.

---

## بخش ۵ — Best Practices

| Practice | Implementation |
|---|---|
| Clean Architecture | domain/data/presentation layers |
| MVVM | ViewModel for UI logic |
| UDF | single UiState data class |
| Repository | single source of truth |
| Use Cases | business logic encapsulation |
| Result type | type-safe error handling |
| Manual DI | constructor injection |

---

## بخش ۶ — Extensions

### Hilt DI

```kotlin
@HiltAndroidApp
class ClinicApp : Application()

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    @Inject lateinit var viewModelFactory: PatientsViewModelFactory
}
```

### Multi-module

```
:app — UI
:domain — models, use cases
:data — repository implementation
:core — shared utilities
```

### Offline-first

```kotlin
class OfflineFirstRepository(
    private val local: LocalDataSource,
    private val remote: RemoteDataSource
) {
    suspend fun getPatients(): Result<List<Patient>> {
        return try {
            val remotePatients = remote.fetchPatients()
            local.cache(remotePatients)
            Result.Success(remotePatients)
        } catch (e: Exception) {
            val localPatients = local.getPatients()
            Result.Success(localPatients)
        }
    }
}
```

---

## جمع‌بندی

در این جلسه اپ کامل با Clean Architecture، MVVM، Repository، Use Cases، UDF و error handling را پیاده کردید.

**فاز بعد:** `14-dependency-injection/` — Dependency Injection
