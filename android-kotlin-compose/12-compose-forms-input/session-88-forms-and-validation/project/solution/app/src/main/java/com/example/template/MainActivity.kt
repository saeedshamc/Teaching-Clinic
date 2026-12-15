package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp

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

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                FormDemo()
            }
        }
    }
}

@Composable
fun FormDemo() {
    var formState by remember { mutableStateOf(FormState()) }
    var errors by remember { mutableStateOf(FormErrors()) }
    var submitted by remember { mutableStateOf(false) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Registration Form", style = MaterialTheme.typography.headlineMedium)

        OutlinedTextField(
            value = formState.name,
            onValueChange = { formState = formState.copy(name = it) },
            label = { Text("Name") },
            isError = errors.nameError != null,
            supportingText = { errors.nameError?.let { Text(it) } },
            modifier = Modifier.fillMaxWidth().padding(top = 16.dp)
        )

        OutlinedTextField(
            value = formState.email,
            onValueChange = { formState = formState.copy(email = it) },
            label = { Text("Email") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),
            isError = errors.emailError != null,
            supportingText = { errors.emailError?.let { Text(it) } },
            modifier = Modifier.fillMaxWidth().padding(top = 8.dp)
        )

        OutlinedTextField(
            value = formState.age,
            onValueChange = { formState = formState.copy(age = it.filter { c -> c.isDigit() }) },
            label = { Text("Age") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            isError = errors.ageError != null,
            supportingText = { errors.ageError?.let { Text(it) } },
            modifier = Modifier.fillMaxWidth().padding(top = 8.dp)
        )

        OutlinedTextField(
            value = formState.phone,
            onValueChange = { formState = formState.copy(phone = it.filter { c -> c.isDigit() }.take(11)) },
            label = { Text("Phone") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
            isError = errors.phoneError != null,
            supportingText = { errors.phoneError?.let { Text(it) } },
            modifier = Modifier.fillMaxWidth().padding(top = 8.dp)
        )

        Button(
            onClick = {
                errors = validateForm(formState)
                submitted = !errors.hasErrors
            },
            modifier = Modifier.padding(top = 16.dp),
            enabled = !submitted
        ) {
            Text("Submit")
        }

        if (submitted) {
            Text("Form submitted successfully!", color = MaterialTheme.colorScheme.primary, modifier = Modifier.padding(top = 16.dp))
        }
    }
}
