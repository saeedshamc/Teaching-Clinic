package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp

data class PatientForm(
    val firstName: String = "",
    val lastName: String = "",
    val nationalId: String = "",
    val phone: String = "",
    val email: String = "",
    val birthDate: String = "",
    val address: String = ""
)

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

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PatientRegistrationForm()
            }
        }
    }
}

@Composable
fun PatientRegistrationForm() {
    var form by remember { mutableStateOf(PatientForm()) }
    var errors by remember { mutableStateOf(PatientErrors()) }
    var submitted by remember { mutableStateOf(false) }

    val focusManager = LocalFocusManager.current
    val keyboardController = LocalSoftwareKeyboardController.current
    val firstNameFocus = remember { FocusRequester() }
    val lastNameFocus = remember { FocusRequester() }
    val nationalIdFocus = remember { FocusRequester() }
    val phoneFocus = remember { FocusRequester() }
    val emailFocus = remember { FocusRequester() }
    val birthDateFocus = remember { FocusRequester() }
    val addressFocus = remember { FocusRequester() }

    LaunchedEffect(Unit) {
        firstNameFocus.requestFocus()
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp)
    ) {
        Text("فرم ثبت بیمار", style = MaterialTheme.typography.headlineMedium)

        OutlinedTextField(
            value = form.firstName,
            onValueChange = { form = form.copy(firstName = it) },
            label = { Text("نام") },
            isError = errors.firstNameError != null,
            supportingText = { errors.firstNameError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 16.dp)
                .focusRequester(firstNameFocus),
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
            keyboardActions = KeyboardActions(onNext = { lastNameFocus.requestFocus() })
        )

        OutlinedTextField(
            value = form.lastName,
            onValueChange = { form = form.copy(lastName = it) },
            label = { Text("نام خانوادگی") },
            isError = errors.lastNameError != null,
            supportingText = { errors.lastNameError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 8.dp)
                .focusRequester(lastNameFocus),
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
            keyboardActions = KeyboardActions(onNext = { nationalIdFocus.requestFocus() })
        )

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

        OutlinedTextField(
            value = form.phone,
            onValueChange = { form = form.copy(phone = it.filter { c -> c.isDigit() }.take(11)) },
            label = { Text("تلفن") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone, imeAction = ImeAction.Next),
            isError = errors.phoneError != null,
            supportingText = { errors.phoneError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 8.dp)
                .focusRequester(phoneFocus),
            keyboardActions = KeyboardActions(onNext = { emailFocus.requestFocus() })
        )

        OutlinedTextField(
            value = form.email,
            onValueChange = { form = form.copy(email = it) },
            label = { Text("ایمیل") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email, imeAction = ImeAction.Next),
            isError = errors.emailError != null,
            supportingText = { errors.emailError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 8.dp)
                .focusRequester(emailFocus),
            keyboardActions = KeyboardActions(onNext = { birthDateFocus.requestFocus() })
        )

        OutlinedTextField(
            value = form.birthDate,
            onValueChange = { form = form.copy(birthDate = it) },
            label = { Text("تاریخ تولد (YYYY/MM/DD)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Next),
            isError = errors.birthDateError != null,
            supportingText = { errors.birthDateError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 8.dp)
                .focusRequester(birthDateFocus),
            keyboardActions = KeyboardActions(onNext = { addressFocus.requestFocus() })
        )

        OutlinedTextField(
            value = form.address,
            onValueChange = { form = form.copy(address = it) },
            label = { Text("آدرس") },
            isError = errors.addressError != null,
            supportingText = { errors.addressError?.let { Text(it) } },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 8.dp)
                .focusRequester(addressFocus),
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
            keyboardActions = KeyboardActions(
                onDone = {
                    focusManager.clearFocus()
                    keyboardController?.hide()
                }
            )
        )

        Button(
            onClick = {
                errors = validatePatientForm(form)
                submitted = !errors.hasErrors
            },
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 24.dp),
            enabled = !submitted
        ) {
            Text("ثبت بیمار")
        }

        if (submitted) {
            Text(
                "بیمار با موفقیت ثبت شد!",
                color = MaterialTheme.colorScheme.primary,
                modifier = Modifier.padding(top = 16.dp)
            )
        }
    }
}
