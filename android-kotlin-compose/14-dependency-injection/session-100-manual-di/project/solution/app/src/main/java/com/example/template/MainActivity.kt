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
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// Domain
data class Patient(val id: Int, val name: String, val age: Int)

// Data layer
class PatientApi {
    suspend fun fetchPatients(): List<Patient> {
        kotlinx.coroutines.delay(500)
        return listOf(
            Patient(1, "علی محمدی", 35),
            Patient(2, "مریم رضایی", 28)
        )
    }
}

class PatientRepository(private val api: PatientApi) {
    suspend fun getPatients(): List<Patient> = api.fetchPatients()
}

// Use case
class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> = repository.getPatients()
}

// ViewModel
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false
)

class PatientsViewModel(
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

// Manual DI container
class AppContainer {
    // Singleton dependencies
    val patientApi = PatientApi()
    val patientRepository = PatientRepository(patientApi)
    val getPatientsUseCase = GetPatientsUseCase(patientRepository)

    // Factory for ViewModels
    fun patientsViewModelFactory() = PatientsViewModelFactory(getPatientsUseCase)
}

class PatientsViewModelFactory(
    private val getPatientsUseCase: GetPatientsUseCase
) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(PatientsViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return PatientsViewModel(getPatientsUseCase) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}

// Application class for DI
class ClinicApplication : android.app.Application() {
    lateinit var appContainer: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        appContainer = AppContainer()
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Get app container from Application
        val app = application as ClinicApplication
        val container = app.appContainer

        setContent {
            MaterialTheme {
                val viewModel: PatientsViewModel = viewModel(
                    factory = container.patientsViewModelFactory()
                )
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Manual DI Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Loading: ${uiState.isLoading}")
                    uiState.patients.forEach { patient ->
                        Text("${patient.name} (${patient.age})", modifier = Modifier.padding(vertical = 4.dp))
                    }
                }
            }
        }
    }
}
