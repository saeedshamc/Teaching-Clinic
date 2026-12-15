package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// ============ DOMAIN LAYER ============
// Pure Kotlin — no Android dependencies

data class Patient(val id: Int, val name: String, val age: Int)

interface PatientRepository {
    suspend fun getPatients(): List<Patient>
    suspend fun getPatientById(id: Int): Patient?
    suspend fun addPatient(patient: Patient)
    suspend fun deletePatient(id: Int)
}

class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> = repository.getPatients()
}

class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int): Patient {
        val patient = Patient(id = System.currentTimeMillis().toInt(), name = name, age = age)
        repository.addPatient(patient)
        return patient
    }
}

// ============ DATA LAYER ============
// Implementation details — Android/database/network

class LocalPatientRepository : PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28)
    )

    override suspend fun getPatients(): List<Patient> = patients.toList()

    override suspend fun getPatientById(id: Int): Patient? = patients.find { it.id == id }

    override suspend fun addPatient(patient: Patient) {
        patients.add(patient)
    }

    override suspend fun deletePatient(id: Int) {
        patients.removeAll { it.id == id }
    }
}

// ============ PRESENTATION LAYER ============
// UI state and ViewModel

data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val addPatientUseCase: AddPatientUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        loadPatients()
    }

    private fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true) }
            try {
                val patients = getPatientsUseCase()
                _uiState.update { it.copy(patients = patients, isLoading = false) }
            } catch (e: Exception) {
                _uiState.update { it.copy(error = e.message, isLoading = false) }
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        viewModelScope.launch {
            addPatientUseCase(name, age)
            loadPatients()
        }
    }
}

// ============ UI LAYER ============
// Compose screens

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Manual DI (will be Hilt in session 101)
        val repository: PatientRepository = LocalPatientRepository()
        val viewModel = PatientsViewModel(
            getPatientsUseCase = GetPatientsUseCase(repository),
            addPatientUseCase = AddPatientUseCase(repository)
        )

        setContent {
            MaterialTheme {
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Patients", style = MaterialTheme.typography.headlineMedium)
                    uiState.patients.forEach { patient ->
                        Text("${patient.name} (${patient.age})", modifier = Modifier.padding(vertical = 4.dp))
                    }
                }
            }
        }
    }
}
