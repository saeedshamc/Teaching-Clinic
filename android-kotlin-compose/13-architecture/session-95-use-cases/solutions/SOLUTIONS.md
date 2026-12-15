# راه‌حل تمرین‌های جلسه ۹۵

## آسان

```kotlin
class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> {
        return repository.getPatients()
    }
}
```

```kotlin
class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int): Patient {
        val patient = Patient(id = repository.getNextId(), name = name, age = age)
        repository.addPatient(patient)
        return patient
    }
}
```

## متوسط

```kotlin
class SearchPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(query: String): List<Patient> {
        return repository.getPatients().filter { it.name.contains(query, ignoreCase = true) }
    }
}
```

## سخت

```kotlin
class GetPatientsFlowUseCase(private val repository: PatientRepository) {
    operator fun invoke(): Flow<List<Patient>> {
        return repository.patientsFlow
    }
}
```
