# جلسه ۹۱ — پروژه فرم ثبت بیمار

## اهداف یادگیری

- یک فرم ثبت بیمار کامل با validation بسازید.
- `FormState` و `FormErrors` data classes را برای complex forms استفاده کنید.
- `FocusRequester` و `ImeAction` را برای keyboard navigation پیاده کنید.
- Persian/RTL support را در forms رعایت کنید.

## پیش‌نیازها

- جلسات ۸۷–۹۰ کامل شده باشد.
- همهٔ مبانی forms و input را بشناسید.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — پروژه Patient Registration

یک فرم ثبت بیمار با features زیر بسازید:

- ۷ fields: نام، نام خانوادگی، کد ملی، تلفن، ایمیل، تاریخ تولد، آدرس
- Complete validation برای هر field
- Focus management با `FocusRequester`
- Keyboard navigation با `ImeAction`
- Persian labels و error messages
- Scrollable form

---

## بخش ۲ — Data Models

### PatientForm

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

### PatientErrors

```kotlin
data class PatientErrors(
    val firstNameError: String? = null,
    val lastNameError: String? = null,
    val nationalIdError: String? = null,
    val phoneError: String? = null,
    val emailError: String? = null,
    val birthDateError: String? = null,
    val addressError: String? = null
) {
    val hasErrors: Boolean
        get() = firstNameError != null || lastNameError != null || nationalIdError != null ||
                phoneError != null || emailError != null || birthDateError != null || addressError != null
}
```

### Validation Function

```kotlin
fun validatePatientForm(state: PatientForm): PatientErrors {
    return PatientErrors(
        firstNameError = if (state.firstName.isBlank()) "نام الزامی است" else null,
        lastNameError = if (state.lastName.isBlank()) "نام خانوادگی الزامی است" else null,
        nationalIdError = when {
            state.nationalId.isBlank() -> "کد ملی الزامی است"
            state.nationalId.length != 10 -> "کد ملی باید ۱۰ رقم باشد"
            !state.nationalId.all { it.isDigit() } -> "کد ملی باید فقط عدد باشد"
            else -> null
        },
        phoneError = when {
            state.phone.isBlank() -> "تلفن الزامی است"
            state.phone.length != 11 -> "تلفن باید ۱۱ رقم باشد"
            !state.phone.startsWith("09") -> "تلفن باید با ۰۹ شروع شود"
            else -> null
        },
        emailError = when {
            state.email.isBlank() -> "ایمیل الزامی است"
            !state.email.contains("@") -> "ایمیل نامعتبر است"
            else -> null
        },
        birthDateError = when {
            state.birthDate.isBlank() -> "تاریخ تولد الزامی است"
            state.birthDate.length != 10 -> "تاریخ تولد باید به فرمت YYYY/MM/DD باشد"
            else -> null
        },
        addressError = if (state.address.isBlank()) "آدرس الزامی است" else null
    )
}
```

---

## بخش ۳ — Form Implementation

### State Management

```kotlin
var form by remember { mutableStateOf(PatientForm()) }
var errors by remember { mutableStateOf(PatientErrors()) }
var submitted by remember { mutableStateOf(false) }
```

### Focus Management

```kotlin
val firstNameFocus = remember { FocusRequester() }
val lastNameFocus = remember { FocusRequester() }
// ... other focus requesters

LaunchedEffect(Unit) {
    firstNameFocus.requestFocus()
}
```

### TextField Example

```kotlin
OutlinedTextField(
    value = form.nationalId,
    onValueChange = { form = form.copy(nationalId = it.filter { c -> c.isDigit() }.take(10)) },
    label = { Text("کد ملی") },
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Next),
    isError = errors.nationalIdError != null,
    supportingText = { errors.nationalIdError?.let { Text(it) } },
    modifier = Modifier
        .fillMaxWidth()
        .padding(top = 8.dp)
        .focusRequester(nationalIdFocus),
    keyboardActions = KeyboardActions(onNext = { phoneFocus.requestFocus() })
)
```

### Submit Button

```kotlin
Button(
    onClick = {
        errors = validatePatientForm(form)
        submitted = !errors.hasErrors
    },
    modifier = Modifier.fillMaxWidth().padding(top = 24.dp),
    enabled = !submitted
) {
    Text("ثبت بیمار")
}
```

---

## بخش ۴ — Best Practices

| Practice | Implementation |
|---|---|
| State management | `PatientForm` data class |
| Validation | `validatePatientForm` function |
| Error display | `isError` + `supportingText` |
| Focus management | `FocusRequester` per field |
| Keyboard navigation | `ImeAction.Next`/`Done` |
| Scrollable | `verticalScroll` for long forms |
| Persian text | RTL-aware labels |

---

## بخش ۵ — Extensions

### Async Validation

```kotlin
LaunchedEffect(form.nationalId) {
    if (form.nationalId.length == 10) {
        val isUnique = validateNationalId(form.nationalId)
        errors = errors.copy(nationalIdError = if (!isUnique) "کد ملی تکراری است" else null)
    }
}
```

### Multi-step Wizard

```kotlin
var step by remember { mutableIntStateOf(0) }
when (step) {
    0 -> PersonalInfoStep(form, { form = it }, { step++ })
    1 -> ContactStep(form, { form = it }, { step++ })
    2 -> ReviewStep(form, { step-- }, { submit() })
}
```

### Accessibility

```kotlin
OutlinedTextField(
    // ...
    modifier = Modifier.semantics {
        contentDescription = "کد ملی بیمار"
    }
)
```

---

## جمع‌بندی

در این جلسه فرم ثبت بیمار کامل با validation، focus management و keyboard navigation را پیاده کردید.

**فاز بعد:** `13-architecture/` — معماری و MVVM
