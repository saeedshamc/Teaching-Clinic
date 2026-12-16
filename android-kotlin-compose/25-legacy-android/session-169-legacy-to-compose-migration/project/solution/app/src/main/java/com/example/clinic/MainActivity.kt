package com.example.clinic

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// AFTER: the same screen in Compose — state hoisted, no findViewById,
// list is LazyColumn, validation is declarative
data class Patient(val id: Int, val name: String, val doctor: String)

private val patients = listOf(
    Patient(1, "علی رضایی", "دکتر احمدی"),
    Patient(2, "مریم کریمی", "دکتر محمدی"),
    Patient(3, "رضا حسینی", "دکتر رضایی")
)

@Composable
fun PatientScreen() {
    var name by remember { mutableStateOf("") }
    var error by remember { mutableStateOf<String?>(null) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        OutlinedTextField(
            value = name,
            onValueChange = { name = it; error = null },
            label = { Text("نام بیمار") },
            isError = error != null,
            modifier = Modifier.fillMaxWidth()
        )
        error?.let { Text(it, color = MaterialTheme.colorScheme.error) }
        Button(onClick = {
            if (name.isBlank()) error = "نام الزامی است" else error = null
        }) { Text("ذخیره") }

        LazyColumn(modifier = Modifier.fillMaxWidth().weight(1f)) {
            items(patients) { p ->
                ListItem(
                    headlineContent = { Text(p.name) },
                    supportingContent = { Text(p.doctor) }
                )
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { PatientScreen() } }
    }
}
