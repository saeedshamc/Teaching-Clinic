package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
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

// Domain models
data class Patient(val id: Int, val name: String, val age: Int)

// Use Cases
class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): List<Patient> {
        return repository.getPatients()
    }
}

class GetPatientByIdUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(id: Int): Patient? {
        return repository.getPatientById(id)
    }
}

class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int): Patient {
        val patient = Patient(id = repository.getNextId(), name = name, age = age)
        repository.addPatient(patient)
        return patient
    }
}

class DeletePatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(id: Int) {
        repository.deletePatient(id)
    }
}

class SearchPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(query: String): List<Patient> {
        return repository.getPatients().filter { it.name.contains(query, ignoreCase = true) }
    }
}

// Repository
class PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28),
        Patient(3, "حسین کریمی", 42)
    )

    suspend fun getPatients(): List<Patient> = patients.toList()

    suspend fun getPatientById(id: Int): Patient? = patients.find { it.id == id }

    suspend fun addPatient(patient: Patient) {
        patients.add(patient)
    }

    suspend fun deletePatient(id: Int) {
        patients.removeAll { it.id == id }
    }

    suspend fun getNextId(): Int = (patients.maxOfOrNull { it.id } ?: 0) + 1
}

// UiState
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val searchQuery: String = "",
    val filteredPatients: List<Patient> = emptyList(),
    val isLoading: Boolean = false
)

class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val getPatientByIdUseCase: GetPatientByIdUseCase,
    private val addPatientUseCase: AddPatientUseCase,
    private val deletePatientUseCase: DeletePatientUseCase,
    private val searchPatientsUseCase: SearchPatientsUseCase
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
            _uiState.update {
                it.copy(
                    patients = patients,
                    filteredPatients = patients,
                    isLoading = false
                )
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        viewModelScope.launch {
            addPatientUseCase(name, age)
            loadPatients()
        }
    }

    fun deletePatient(id: Int) {
        viewModelScope.launch {
            deletePatientUseCase(id)
            loadPatients()
        }
    }

    fun search(query: String) {
        viewModelScope.launch {
            _uiState.update { it.copy(searchQuery = query) }
            if (query.isBlank()) {
                _uiState.update { it.copy(filteredPatients = it.patients) }
            } else {
                val results = searchPatientsUseCase(query)
                _uiState.update { it.copy(filteredPatients = results) }
            }
        }
    }

    fun getPatient(id: Int) {
        viewModelScope.launch {
            val patient = getPatientByIdUseCase(id)
            // handle patient
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Manual DI
        val repository = PatientRepository()
        val viewModel = PatientsViewModel(
            getPatientsUseCase = GetPatientsUseCase(repository),
            getPatientByIdUseCase = GetPatientByIdUseCase(repository),
            addPatientUseCase = AddPatientUseCase(repository),
            deletePatientUseCase = DeletePatientUseCase(repository),
            searchPatientsUseCase = SearchPatientsUseCase(repository)
        )

        setContent {
            MaterialTheme {
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Patients", style = MaterialTheme.typography.headlineMedium)
                    Text("Count: ${uiState.filteredPatients.size}")

                    Button(onClick = { viewModel.addPatient("Test", 30) }, modifier = Modifier.padding(top = 16.dp)) {
                        Text("Add Patient")
                    }
                    Button(onClick = { viewModel.deletePatient(1) }) {
                        Text("Delete Patient 1")
                    }
                    Button(onClick = { viewModel.search("علی") }) {
                        Text("Search 'علی'")
                    }
                }
            }
        }
    }
}
