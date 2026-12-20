package com.example.clinic.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel

@Composable
fun PatientScreen(vm: PatientViewModel = viewModel()) {
    val patients by vm.patients.collectAsState()
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic Patients", style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(8.dp))
        OutlinedTextField(name, { name = it }, label = { Text("Name") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(phone, { phone = it }, label = { Text("Phone") }, modifier = Modifier.fillMaxWidth())
        Button(onClick = {
            if (name.isNotBlank()) { vm.add(name, phone); name = ""; phone = "" }
        }) { Text("Add patient") }
        LazyColumn(Modifier.fillMaxWidth().weight(1f)) {
            items(patients) { p ->
                ListItem(headlineContent = { Text(p.name) }, supportingContent = { Text(p.phone) })
            }
        }
    }
}
