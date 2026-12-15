# جلسه ۱۰۰ — Manual DI

## اهداف یادگیری

- Dependency Injection را بشناسید — چرا و چطور.
- `AppContainer` برای manual DI بسازید.
- `ViewModelFactory` برای ViewModel creation.
- `Application` class برای container initialization.
- Singleton و scoped dependencies را درک کنید.

## پیش‌نیازها

- جلسهٔ ۹۹ کامل شده باشد.
- Clean Architecture را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Dependency Injection؟

DI به شما اجازه می‌دهد dependencies را از outside inject کنید:

### Benefits

- Testable — mock dependencies در tests
- Flexible — swap implementations
- Maintainable — clear dependencies
- Decoupled — classes بدون knowing implementations

### Manual DI vs Hilt

| Feature | Manual DI | Hilt |
|---|---|---|
| Setup | Simple | More complex |
| Boilerplate | More code | Less code |
| Learning curve | Easy | Medium |
| Best for | Small apps, learning | Production apps |

---

## بخش ۲ — AppContainer

```kotlin
class AppContainer {
    // Singleton dependencies
    val patientApi = PatientApi()
    val patientRepository = PatientRepository(patientApi)
    val getPatientsUseCase = GetPatientsUseCase(patientRepository)

    // Factory for ViewModels
    fun patientsViewModelFactory() = PatientsViewModelFactory(getPatientsUseCase)
}
```

### Dependency Graph

```
AppContainer
├── PatientApi (singleton)
├── PatientRepository (singleton) → depends on PatientApi
├── GetPatientsUseCase (singleton) → depends on PatientRepository
└── PatientsViewModelFactory → creates PatientsViewModel
```

---

## بخش ۳ — ViewModel Factory

```kotlin
class PatientsViewModelFactory(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(PatientsViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return PatientsViewModel(getPatientsUseCase) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}
```

---

## بخش ۴ — Application Class

```kotlin
class ClinicApplication : Application() {
    lateinit var appContainer: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        appContainer = AppContainer()
    }
}
```

### AndroidManifest.xml

```xml
<application
    android:name=".ClinicApplication"
    ...>
```

---

## بخش ۵ — Using in Activity

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val app = application as ClinicApplication
        val container = app.appContainer

        setContent {
            MaterialTheme {
                val viewModel: PatientsViewModel = viewModel(
                    factory = container.patientsViewModelFactory()
                )
                val uiState by viewModel.uiState.collectAsState()
                // UI
            }
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| create dependencies در composable | AppContainer در Application |
| forget `lateinit var` | `lateinit` برای container |
| heavy dependencies در factory | factory فقط ViewModel بسازد |
| forget singleton scope | singleton در AppContainer |
| forget AndroidManifest | `android:name` برای Application |

---

## جمع‌بندی

در این جلسه Manual DI، AppContainer، ViewModelFactory و Application class را یاد گرفتید.

**جلسهٔ بعد:** `14-dependency-injection/session-101-hilt-setup/` — Hilt Setup
