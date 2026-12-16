package com.example.legacy

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun InteropScreen() {
    // Kotlin calling Java — looks like a normal Kotlin class
    val repo = PatientRepository()
    // Java getter/setter appear as Kotlin property syntax
    val clinic = repo.clinicName
    repo.clinicName = "New Clinic"

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic: $clinic", style = MaterialTheme.typography.headlineMedium)
        repo.patients.forEach { patient ->
            // Java static method called like Kotlin function
            Text(PatientRepository.formatPatient(patient, 30))
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { InteropScreen() } }
    }
}
