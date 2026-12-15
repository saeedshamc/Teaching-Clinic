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
import dagger.hilt.android.HiltAndroidApp
import dagger.hilt.android.lifecycle.HiltViewModel
import dagger.hilt.android.AndroidEntryPoint
import dagger.hilt.android.qualifiers.ApplicationContext
import javax.inject.Inject
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// Domain
data class Patient(val id: Int, val name: String, val age: Int)

// Data layer
class PatientApi @Inject constructor() {
    suspend fun fetchPatients(): List<Patient> {
        delay(500)
        return listOf(
            Patient(1, "علی محمدی", 35),
            Patient(2, "مریم رضایی", 28)
        )
    }
}

class PatientRepository @Inject constructor(private val api: PatientApi) {
    suspend fun getPatients(): List<Patient> = api.fetchPatients()
}

// Use case
class GetPatientsUseCase @Inject constructor(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> = repository.getPatients()
}

// ViewModel with Hilt
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false
)

@HiltViewModel
class PatientsViewModel @Inject constructor(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        loadPatients()
    }

    private fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true) }
            val patients = getPatientsUseCase()
            _uiState.update { it.copy(patients = patients, isLoading = false) }
        }
    }
}

// Hilt Application
@HiltAndroidApp
class ClinicApplication : android.app.Application()

// Hilt Activity
@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val viewModel: PatientsViewModel = viewModel()
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Hilt Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Loading: ${uiState.isLoading}")
                    uiState.patients.forEach { patient ->
                        Text("${patient.name} (${patient.age})", modifier = Modifier.padding(vertical = 4.dp))
                    }
                }
            }
        }
    }
}
