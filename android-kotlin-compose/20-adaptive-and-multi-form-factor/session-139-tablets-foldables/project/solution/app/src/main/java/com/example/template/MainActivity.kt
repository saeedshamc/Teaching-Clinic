package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.VerticalDivider
import androidx.compose.material3.ListItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.windowsizeclass.ExperimentalMaterial3WindowSizeClassApi
import androidx.compose.material3.windowsizeclass.WindowSizeClass
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.material3.windowsizeclass.calculateWindowSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class Patient(val id: Int, val name: String, val room: String)

val patients = listOf(
    Patient(1, "Sara Ahmadi", "101"),
    Patient(2, "Ali Rezaei", "102"),
    Patient(3, "Maryam Karimi", "103"),
    Patient(4, "Reza Mohammadi", "104")
)

// Canonical list-detail layout:
//   Compact  -> list OR detail (navigation between them)
//   Medium+  -> list and detail side by side
@OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
@Composable
fun PatientApp(windowSizeClass: WindowSizeClass) {
    var selected by remember { mutableStateOf<Patient?>(null) }
    val isCompact = windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact

    if (isCompact) {
        // Phone: show list or detail, not both
        if (selected == null) {
            PatientList(patients, onSelect = { selected = it }, highlightId = null)
        } else {
            PatientDetail(selected!!, onBack = { selected = null })
        }
    } else {
        // Tablet/foldable: two panes
        Row(modifier = Modifier.fillMaxSize()) {
            Column(modifier = Modifier.weight(1f).fillMaxHeight()) {
                PatientList(patients, onSelect = { selected = it }, highlightId = selected?.id)
            }
            VerticalDivider(modifier = Modifier.fillMaxHeight().padding(vertical = 16.dp))
            Box(modifier = Modifier.weight(2f).fillMaxHeight()) {
                if (selected != null) {
                    PatientDetail(selected!!, onBack = null)
                } else {
                    Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxSize()) {
                        Text("Select a patient", style = MaterialTheme.typography.bodyLarge)
                    }
                }
            }
        }
    }
}

@Composable
fun PatientList(
    patients: List<Patient>,
    onSelect: (Patient) -> Unit,
    highlightId: Int?
) {
    LazyColumn {
        items(patients) { patient ->
            ListItem(
                headlineContent = { Text(patient.name) },
                supportingContent = { Text("Room ${patient.room}") },
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onSelect(patient) }
            )
            if (patient.id == highlightId) {
                HorizontalDivider()
            }
        }
    }
}

@Composable
fun PatientDetail(patient: Patient, onBack: (() -> Unit)?) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        if (onBack != null) {
            Text("← Back", modifier = Modifier
                .padding(bottom = 8.dp)
                .clickable { onBack() })
        }
        Text(patient.name, style = MaterialTheme.typography.headlineMedium)
        Text("Room: ${patient.room}", style = MaterialTheme.typography.bodyLarge)
        Text("ID: ${patient.id}", style = MaterialTheme.typography.bodyMedium)
    }
}

class MainActivity : ComponentActivity() {
    @OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PatientApp(calculateWindowSizeClass(this))
            }
        }
    }
}
