# جلسه ۱۰۱ — Hilt Setup

## اهداف یادگیری

- Hilt را به پروژه اضافه کنید — Gradle plugin، KSP، dependencies.
- `@HiltAndroidApp` برای Application class.
- `@AndroidEntryPoint` برای Activity/Fragment/Service.
- `@HiltViewModel` و `@Inject constructor` برای ViewModels.
- `@Module` و `@Provides` برای custom dependencies.

## پیش‌نیازها

- جلسهٔ ۱۰۰ کامل شده باشد.
- Manual DI را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Hilt Setup

### Gradle Configuration

```kotlin
// libs.versions.toml
hilt = "2.52"
ksp = "2.0.21-1.0.28"

[plugins]
hilt = { id = "com.google.dagger.hilt.android", version.ref = "hilt" }
ksp = { id = "com.google.devtools.ksp", version.ref = "ksp" }

[libraries]
hilt-android = { group = "com.google.dagger", name = "hilt-android", version.ref = "hilt" }
hilt-compiler = { group = "com.google.dagger", name = "hilt-android-compiler", version.ref = "hilt" }
```

```kotlin
// app/build.gradle.kts
plugins {
    alias(libs.plugins.hilt)
    alias(libs.plugins.ksp)
}

dependencies {
    implementation(libs.hilt.android)
    ksp(libs.hilt.compiler)
}
```

---

## بخش ۲ — Application Class

```kotlin
@HiltAndroidApp
class ClinicApplication : Application()
```

### AndroidManifest.xml

```xml
<application
    android:name=".ClinicApplication"
    ...>
```

---

## بخش ۳ — AndroidEntryPoint

```kotlin
@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val viewModel: PatientsViewModel = viewModel()
                // UI
            }
        }
    }
}
```

### Dependency Injection in Activity

```kotlin
@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    @Inject lateinit var patientRepository: PatientRepository

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // patientRepository is now available
    }
}
```

---

## بخش ۴ — HiltViewModel

```kotlin
@HiltViewModel
class PatientsViewModel @Inject constructor(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModel() {
    // ...
}
```

### Usage in Compose

```kotlin
@Composable
fun PatientsScreen() {
    val viewModel: PatientsViewModel = viewModel()
    val uiState by viewModel.uiState.collectAsState()
    // UI
}
```

---

## بخش ۵ — @Module و @Provides

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides
    fun providePatientApi(): PatientApi {
        return PatientApi()
    }

    @Provides
    fun providePatientRepository(api: PatientApi): PatientRepository {
        return PatientRepository(api)
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `ksp` plugin | `ksp` برای annotation processing |
| forget `@HiltAndroidApp` | Application class باید `@HiltAndroidApp` باشد |
| forget `android:name` در manifest | Application class را declare کنید |
| `@Inject` بدون constructor | `@Inject constructor` برای ViewModel |
| forget `ksp(libs.hilt.compiler)` | compiler dependency با `ksp` |

---

## جمع‌بندی

در این جلسه Hilt setup، `@HiltAndroidApp`، `@AndroidEntryPoint`، `@HiltViewModel` و `@Module` را یاد گرفتید.

**جلسهٔ بعد:** `14-dependency-injection/session-102-hilt-advanced/` — Hilt پیشرفته
