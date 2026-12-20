# راه‌حل تمرین‌های جلسهٔ ۱۸۱

## آسان
```kotlin
// core:common
class GetPatientsUseCase(private val repo: PatientRepository) {
    suspend operator fun invoke() = repo.getPatients()
}
class AddPatientUseCase(private val repo: PatientRepository) {
    suspend operator fun invoke(name: String, phone: String) = repo.addPatient(name, phone)
}
// ViewModel: constructor(getPatients: GetPatientsUseCase, addPatient: AddPatientUseCase)
```

## متوسط
`RoomPatientRepository` با `@Dao` + `@Database` در `core:data` — KSP plugin باید در آن ماژول هم اعمال شود.
Navigation: `androidx.navigation:navigation-compose` در app + `NavHost` با route به `PatientScreen`.

## سخت
Hilt: `com.google.dagger:hilt-android` + KSP + `@HiltAndroidApp` + `@AndroidEntryPoint` — `PatientViewModel` با `@HiltViewModel` و `@Inject constructor`.
KMP: `kotlin("multiplatform")` در core:common + `jvm()` target.
