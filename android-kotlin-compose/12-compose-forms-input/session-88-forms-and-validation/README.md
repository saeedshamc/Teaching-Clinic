# جلسه ۸۸ — فرم و Validation

## اهداف یادگیری

- `FormState` و `FormErrors` data classes را برای form management بسازید.
- `validateForm` function را برای validation پیاده کنید.
- `isError` و `supportingText` را برای error display استفاده کنید.
- Real-time و submit-time validation را درک کنید.

## پیش‌نیازها

- جلسهٔ ۸۷ کامل شده باشد.
- Data classes را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Form State Management

```kotlin
data class FormState(
    val name: String = "",
    val email: String = "",
    val age: String = "",
    val phone: String = ""
)

data class FormErrors(
    val nameError: String? = null,
    val emailError: String? = null,
    val ageError: String? = null,
    val phoneError: String? = null
) {
    val hasErrors: Boolean
        get() = nameError != null || emailError != null || ageError != null || phoneError != null
}
```

---

## بخش ۲ — Validation Function

```kotlin
fun validateForm(state: FormState): FormErrors {
    return FormErrors(
        nameError = if (state.name.isBlank()) "Name is required" else null,
        emailError = when {
            state.email.isBlank() -> "Email is required"
            !state.email.contains("@") -> "Invalid email format"
            else -> null
        },
        ageError = when {
            state.age.isBlank() -> "Age is required"
            state.age.toIntOrNull() == null -> "Age must be a number"
            state.age.toInt() !in 1..120 -> "Age must be between 1 and 120"
            else -> null
        },
        phoneError = when {
            state.phone.isBlank() -> "Phone is required"
            state.phone.length != 11 -> "Phone must be 11 digits"
            !state.phone.all { it.isDigit() } -> "Phone must contain only digits"
            else -> null
        }
    )
}
```

---

## بخش ۳ — Form UI

```kotlin
@Composable
fun FormDemo() {
    var formState by remember { mutableStateOf(FormState()) }
    var errors by remember { mutableStateOf(FormErrors()) }
    var submitted by remember { mutableStateOf(false) }

    Column {
        OutlinedTextField(
            value = formState.name,
            onValueChange = { formState = formState.copy(name = it) },
            label = { Text("Name") },
            isError = errors.nameError != null,
            supportingText = { errors.nameError?.let { Text(it) } }
        )

        // ... other fields

        Button(
            onClick = {
                errors = validateForm(formState)
                submitted = !errors.hasErrors
            }
        ) {
            Text("Submit")
        }

        if (submitted) {
            Text("Form submitted successfully!")
        }
    }
}
```

---

## بخش ۴ — Real-time Validation

```kotlin
LaunchedEffect(formState.email) {
    errors = errors.copy(
        emailError = if (formState.email.isNotBlank() && !formState.email.contains("@")) {
            "Invalid email"
        } else null
    )
}
```

### Touched State

```kotlin
var nameTouched by remember { mutableStateOf(false) }

OutlinedTextField(
    value = formState.name,
    onValueChange = {
        formState = formState.copy(name = it)
        nameTouched = true
    },
    isError = nameTouched && errors.nameError != null,
    supportingText = {
        if (nameTouched) errors.nameError?.let { Text(it) }
    }
)
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `copy()` برای state update | `formState.copy(field = value)` |
| validation در `onValueChange` | validation در separate function |
| forget `isError`/`supportingText` | error display برای UX |
| heavy validation در composable | validation در ViewModel یا function |
| forget `touched` state | show errors only after interaction |

---

## جمع‌بندی

در این جلسه `FormState`، `FormErrors`، `validateForm` و real-time validation را یاد گرفتید.

**جلسهٔ بعد:** `12-compose-forms-input/session-89-focus-keyboard-ime/` — Focus، Keyboard و IME
