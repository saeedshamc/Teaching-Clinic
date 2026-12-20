package com.example.clinic.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.clinic.data.Appointment
import com.example.clinic.data.ClinicDatabase
import com.example.clinic.data.PatientRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class AppointmentViewModel(app: android.app.Application) : ViewModel() {
    private val db = ClinicDatabase.get(app)
    private val repo = PatientRepository(app)

    val appointments = db.appointmentDao().observeAll().stateIn(
        viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList()
    )

    fun add(patientName: String, doctor: String, date: String, time: String) {
        viewModelScope.launch {
            db.appointmentDao().insert(Appointment(patientName = patientName, doctor = doctor, date = date, time = time))
        }
    }
}

@Composable
fun AppointmentScreen(vm: AppointmentViewModel = viewModel()) {
    val appointments by vm.appointments.collectAsState()
    var patient by remember { mutableStateOf("") }
    var doctor by remember { mutableStateOf("") }
    var date by remember { mutableStateOf("") }
    var time by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Appointments", style = MaterialTheme.typography.headlineMedium)
        OutlinedTextField(patient, { patient = it }, label = { Text("Patient") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(doctor, { doctor = it }, label = { Text("Doctor") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(date, { date = it }, label = { Text("Date (YYYY-MM-DD)") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(time, { time = it }, label = { Text("Time") }, modifier = Modifier.fillMaxWidth())
        Button(onClick = {
            if (patient.isNotBlank() && date.isNotBlank()) {
                vm.add(patient, doctor, date, time)
                patient = ""; doctor = ""; date = ""; time = ""
            }
        }) { Text("Book") }
        LazyColumn(Modifier.fillMaxWidth().weight(1f)) {
            items(appointments) { a ->
                ListItem(
                    headlineContent = { Text("${a.patientName} — ${a.doctor}") },
                    supportingContent = { Text("${a.date} ${a.time}") }
                )
            }
        }
    }
}
