# راه‌حل تمرین‌های جلسه ۱۰۱

## آسان

```kotlin
// build.gradle.kts
plugins {
    alias(libs.plugins.hilt)
    alias(libs.plugins.ksp)
}
dependencies {
    implementation(libs.hilt.android)
    ksp(libs.hilt.compiler)
}
```

```kotlin
@HiltAndroidApp
class ClinicApplication : Application()
```

## متوسط

```kotlin
@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    @Inject lateinit var viewModel: PatientsViewModel
}
```

```kotlin
@HiltViewModel
class PatientsViewModel @Inject constructor(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModel() { }
```

## سخت

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides
    fun providePatientApi(): PatientApi = PatientApi()
}
```
