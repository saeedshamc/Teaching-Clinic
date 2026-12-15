# راه‌حل تمرین‌های جلسه ۱۰۰

## آسان

```kotlin
class AppContainer {
    val patientApi = PatientApi()
    val patientRepository = PatientRepository(patientApi)
    val getPatientsUseCase = GetPatientsUseCase(patientRepository)

    fun patientsViewModelFactory() = PatientsViewModelFactory(getPatientsUseCase)
}
```

```kotlin
class PatientsViewModelFactory(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        return PatientsViewModel(getPatientsUseCase) as T
    }
}
```

## متوسط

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

## سخت

```kotlin
// Hilt migration
@HiltAndroidApp
class ClinicApp : Application()

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    @Inject lateinit var viewModel: PatientsViewModel
}
```
