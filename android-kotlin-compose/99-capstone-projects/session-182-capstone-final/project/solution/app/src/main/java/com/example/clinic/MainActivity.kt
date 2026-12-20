package com.example.clinic

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.clinic.ui.AppointmentScreen
import com.example.clinic.ui.PatientScreen

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { ClinicApp() } }
    }
}

@Composable
fun ClinicApp() {
    val nav = rememberNavController()
    var tab by remember { mutableStateOf("patients") }
    Scaffold(bottomBar = {
        NavigationBar {
            NavigationBarItem(selected = tab == "patients", onClick = { tab = "patients"; nav.navigate("patients") { popUpTo(0) } }, icon = {}, label = { Text("Patients") })
            NavigationBarItem(selected = tab == "appointments", onClick = { tab = "appointments"; nav.navigate("appointments") { popUpTo(0) } }, icon = {}, label = { Text("Appointments") })
        }
    }) { padding ->
        NavHost(nav, startDestination = "patients", modifier = Modifier.padding(padding)) {
            composable("patients") { PatientScreen() }
            composable("appointments") { AppointmentScreen() }
        }
    }
}
