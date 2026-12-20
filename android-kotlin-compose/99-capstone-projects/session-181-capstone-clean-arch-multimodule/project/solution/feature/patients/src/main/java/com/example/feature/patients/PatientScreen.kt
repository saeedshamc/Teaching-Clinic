package com.example.feature.patients

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel

@Composable
fun PatientScreen(vm: PatientViewModel) {
    val state by vm.uiState.collectAsState()
    var name by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Patients", style = MaterialTheme.typography.headlineMedium)
        if (state.isLoading) LinearProgressIndicator(Modifier.fillMaxWidth())
        state.error?.let { Text(it, color = MaterialTheme.colorScheme.error) }
        OutlinedTextField(name, { name = it }, label = { Text("Name") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(phone, { phone = it }, label = { Text("Phone") }, modifier = Modifier.fillMaxWidth())
        Button(onClick = { if (name.isNotBlank()) { vm.add(name, phone); name = ""; phone = "" } }) {
            Text("Add")
        }
        LazyColumn(Modifier.fillMaxWidth().weight(1f)) {
            items(state.patients) { p ->
                ListItem(headlineContent = { Text(p.name) }, supportingContent = { Text(p.phone) })
            }
        }
    }
}
