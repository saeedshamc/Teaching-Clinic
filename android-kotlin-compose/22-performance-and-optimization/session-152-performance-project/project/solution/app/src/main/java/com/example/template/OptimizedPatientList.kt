package com.example.template

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// Performance-optimized patient list:
//  - stable data class
//  - key in LazyColumn
//  - derivedStateOf for filter
//  - remember for expensive formatting
data class PatientRecord(val id: Int, val name: String, val age: Int, val room: String)

val patientRecords = (1..300).map {
    PatientRecord(it, "Patient $it", 20 + (it % 50), "R${100 + it}")
}

@Composable
fun OptimizedPatientList() {
    var query by remember { mutableStateOf("") }
    var sortByName by remember { mutableStateOf(false) }

    val filtered by remember(query, sortByName) {
        derivedStateOf {
            val base = if (query.isBlank()) patientRecords
            else patientRecords.filter {
                it.name.contains(query, ignoreCase = true) ||
                    it.room.contains(query, ignoreCase = true)
            }
            if (sortByName) base.sortedBy { it.name } else base
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Patients (${filtered.size})", style = MaterialTheme.typography.headlineMedium)

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            label = { Text("Search name or room") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
        )

        androidx.compose.material3.TextButton(onClick = { sortByName = !sortByName }) {
            Text(if (sortByName) "Sort: Name ✓" else "Sort: Name")
        }

        LazyColumn(modifier = Modifier.weight(1f)) {
            items(filtered, key = { it.id }) { patient ->
                OptimizedPatientRow(patient)
            }
        }
    }
}

@Composable
fun OptimizedPatientRow(patient: PatientRecord) {
    // Expensive string building hoisted out of recomposition scope
    val displayText = remember(patient.id) {
        "${patient.name} — age ${patient.age}, room ${patient.room}"
    }
    Text(displayText, modifier = Modifier.padding(vertical = 4.dp))
}
