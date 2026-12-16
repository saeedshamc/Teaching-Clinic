package com.example.shared

import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import com.example.shared.ui.PatientScreen

expect fun platformName(): String

@Composable
fun SharedGreeting() {
    MaterialTheme { PatientScreen() }
}
