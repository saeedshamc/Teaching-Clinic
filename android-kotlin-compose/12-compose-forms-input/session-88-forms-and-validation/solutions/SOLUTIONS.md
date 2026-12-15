# راه‌حل تمرین‌های جلسه ۸۸

## آسان

```kotlin
data class FormState(val name: String = "", val email: String = "")
data class FormErrors(val nameError: String? = null, val emailError: String? = null)

fun validateForm(state: FormState): FormErrors {
    return FormErrors(
        nameError = if (state.name.isBlank()) "Required" else null,
        emailError = if (!state.email.contains("@")) "Invalid" else null
    )
}
```

## متوسط

```kotlin
LaunchedEffect(formState.email) {
    errors = errors.copy(emailError = if (formState.email.isNotBlank() && !formState.email.contains("@")) "Invalid" else null)
}
```

```kotlin
var nameTouched by remember { mutableStateOf(false) }
OutlinedTextField(
    value = formState.name,
    onValueChange = { formState = formState.copy(name = it); nameTouched = true },
    isError = nameTouched && errors.nameError != null
)
```

## سخت

```kotlin
suspend fun validateEmail(email: String): Boolean {
    return withContext(Dispatchers.IO) {
        // check if email exists in database
    }
}
```
