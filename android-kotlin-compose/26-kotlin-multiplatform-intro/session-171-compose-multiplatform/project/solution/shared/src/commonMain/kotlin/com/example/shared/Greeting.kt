package com.example.shared

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.shared.ui.ClinicButton
import com.example.shared.ui.ClinicCard

expect fun platformName(): String

@Composable
fun SharedGreeting() {
    var count by remember { mutableStateOf(0) }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic App — ${platformName()}", style = MaterialTheme.typography.headlineMedium)
        Spacer(Modifier.height(16.dp))
        ClinicCard(title = "Appointments", subtitle = "3 upcoming")
        Spacer(Modifier.height(8.dp))
        ClinicCard(title = "Patients", subtitle = "42 registered")
        Spacer(Modifier.height(16.dp))
        ClinicButton(text = "Counter: $count", onClick = { count++ })
    }
}
