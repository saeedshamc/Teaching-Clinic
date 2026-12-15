# راه‌حل تمرین‌های جلسه ۹۱

## آسان

```kotlin
data class PatientForm(
    val firstName: String = "",
    val lastName: String = "",
    val nationalId: String = "",
    val phone: String = "",
    val email: String = "",
    val birthDate: String = "",
    val address: String = ""
)
```

```kotlin
fun validatePatientForm(state: PatientForm): PatientErrors {
    return PatientErrors(
        nationalIdError = when {
            state.nationalId.isBlank() -> "Required"
            state.nationalId.length != 10 -> "Must be 10 digits"
            else -> null
        }
    )
}
```

## متوسط

```kotlin
keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
keyboardActions = KeyboardActions(onNext = { nextFocus.requestFocus() })
```

```kotlin
Column(modifier = Modifier.verticalScroll(rememberScrollState())) { }
```

## سخت

```kotlin
suspend fun validateNationalId(id: String): Boolean {
    return withContext(Dispatchers.IO) {
        // check database
    }
}
```
