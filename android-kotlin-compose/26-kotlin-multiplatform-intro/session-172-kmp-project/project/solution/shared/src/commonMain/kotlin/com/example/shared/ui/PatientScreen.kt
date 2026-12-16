package com.example.shared.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.shared.Patient
import com.example.shared.PatientRepository

@Composable
fun PatientScreen() {
    val repo = remember { PatientRepository() }
    var patients by remember { mutableStateOf(repo.all()) }
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Patients", style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(8.dp))
        ClinicTextField(value = name, onValueChange = { name = it }, label = "Name")
        ClinicTextField(value = phone, onValueChange = { phone = it }, label = "Phone")
        ClinicButton(text = "Add", onClick = {
            if (name.isNotBlank()) {
                repo.add(name, phone)
                patients = repo.all()
                name = ""; phone = ""
            }
        })
        LazyColumn(modifier = Modifier.fillMaxWidth().weight(1f)) {
            items(patients) { p ->
                ClinicCard(title = p.name, subtitle = p.phone)
                Spacer(Modifier.height(4.dp))
            }
        }
    }
}
