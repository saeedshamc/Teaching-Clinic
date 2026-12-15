# راه‌حل تمرین‌های جلسه ۹۶

## آسان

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

## متوسط

```kotlin
// domain/repository/PatientRepository.kt
interface PatientRepository {
    suspend fun getPatients(): List<Patient>
}

// data/repository/LocalPatientRepository.kt
class LocalPatientRepository : PatientRepository {
    override suspend fun getPatients(): List<Patient> = // implementation
}
```

## سخت

```kotlin
// settings.gradle.kts
include(":domain")
include(":data")
include(":presentation")
include(":app")
```
