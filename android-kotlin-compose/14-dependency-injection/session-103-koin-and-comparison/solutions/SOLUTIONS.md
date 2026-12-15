# راه‌حل تمرین‌های جلسه ۱۰۳

## آسان

```kotlin
// build.gradle.kts
dependencies {
    implementation(libs.koin.android)
    implementation(libs.koin.androidx.compose)
}
```

```kotlin
val appModule = module {
    single { PatientApi() }
    factory { GetPatientsUseCase(get()) }
}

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

## متوسط

```kotlin
class MainActivity : ComponentActivity() {
    private val viewModel: PatientsViewModel by inject()
}
```

```kotlin
val userModule = module {
    scope(named("user")) { (userId: String) -> UserRepository(userId) }
}
```

## سخت

```kotlin
val dataModule = module {
    single<PatientDataSource>(named("local")) { LocalPatientSource() }
    single<PatientDataSource>(named("remote")) { RemotePatientSource() }
}
```
