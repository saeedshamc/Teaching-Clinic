# جلسه ۱۰۳ — Koin و مقایسه با Hilt

## اهداف یادگیری

- Koin را راه‌اندازی کنید — `startKoin`، `module`، `single`، `factory`.
- `by inject()` و `viewModel()` برای Compose.
- `named()` برای qualifierها.
- مقایسه Hilt و Koin — مزایا و معایب.
- چه زمانی کدام را انتخاب کنیم.

## پیش‌نیازها

- جلسهٔ ۱۰۲ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Koin Setup

### Dependencies

```kotlin
// libs.versions.toml
koin = "3.5.6"

[libraries]
koin-android = { group = "io.insert-koin", name = "koin-android", version.ref = "koin" }
koin-androidx-compose = { group = "io.insert-koin", name = "koin-androidx-compose", version.ref = "koin" }
```

```kotlin
// app/build.gradle.kts
dependencies {
    implementation(libs.koin.android)
    implementation(libs.koin.androidx.compose)
}
```

---

## بخش ۲ — Koin Module

```kotlin
val appModule = module {
    single { PatientApi() }
    single { PatientRepository(get()) }
    factory { GetPatientsUseCase(get()) }
    viewModel { PatientsViewModel(get()) }
}
```

| DSL | Lifecycle | کاربرد |
|---|---|---|
| `single { }` | Singleton | یک instance برای کل اپ |
| `factory { }` | New instance هر بار | برای objects بدون state |
| `viewModel { }` | ViewModel-scoped | برای ViewModels |
| `scope { }` | Custom scope | برای custom lifecycle |

---

## بخش ۳ — startKoin

```kotlin
class ClinicApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        startKoin {
            androidContext(this@ClinicApplication)
            modules(appModule)
        }
    }
}
```

---

## بخش ۴ — Inject در Compose

### Activity

```kotlin
class MainActivity : ComponentActivity() {
    private val viewModel: PatientsViewModel by inject()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            val uiState by viewModel.uiState.collectAsState()
            // UI
        }
    }
}
```

### Composable Function

```kotlin
@Composable
fun PatientsScreen() {
    val viewModel: PatientsViewModel = koinViewModel()
    val uiState by viewModel.uiState.collectAsState()
    // UI
}
```

---

## بخش ۵ — Named Qualifiers

```kotlin
val dataModule = module {
    single<PatientDataSource>(named("local")) { LocalPatientSource() }
    single<PatientDataSource>(named("remote")) { RemotePatientSource() }
}

class PatientsViewModel(
    @Named("local") private val localSource: PatientDataSource,
    @Named("remote") private val remoteSource: PatientDataSource
) : ViewModel() { }
```

---

## بخش ۶ — Hilt در برابر Koin

| ویژگی | Hilt | Koin |
|---|---|---|
| Compile-time | ✅ Dagger compile-time | ❌ Runtime |
| Boilerplate | بیشتر (annotations) | کمتر (DSL) |
| Learning curve | تندتر | ملایم‌تر |
| Performance | بهتر (compile-time) | خوب (runtime) |
| Testing | `@UninstallModules` | `stopKoin`/`startKoin` |
| Kotlin-first | نه (Java-based) | بله |
| Multi-module | عالی | خوب |
| Magic | کمتر | بیشتر (runtime) |

### چه زمانی Hilt؟

- پروژه‌های بزرگ و complex
- تیم‌های با تجربه Dagger
- وقتی compile-time safety مهم است

### چه زمانی Koin؟

- پروژه‌های کوچک و medium
- وقتی می‌خواهید سریع شروع کنید
- وقتی Kotlin DSL را ترجیح می‌دهید

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `startKoin` | در Application class صدا بزنید |
| `single` برای همه چیز | `factory` برای stateless objects |
| forget `androidContext` | برای `androidContext()` لازم است |
| `by inject()` در Composable | `koinViewModel()` برای ViewModel |
| named بدون `@Named` | هر دو طرف باید `named`/`@Named` باشند |

---

## جمع‌بندی

در این جلسه Koin را یاد گرفتید و با Hilt مقایسه کردید. Hilt برای پروژه‌های بزرگ و Koin برای پروژه‌های کوچک‌تر مناسب‌تر است.

**جلسهٔ بعد:** `15-networking/session-104-retrofit-basics/` — Retrofit
