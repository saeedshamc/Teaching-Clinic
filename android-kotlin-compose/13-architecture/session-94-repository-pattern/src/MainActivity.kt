package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.CircularProgressIndicator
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
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// Domain model
data class Patient(val id: Int, val name: String, val age: Int)

// Local data source (simulates database)
class LocalPatientDataSource {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28),
        Patient(3, "حسین کریمی", 42)
    )

    fun getPatients(): List<Patient> = patients.toList()

    fun addPatient(patient: Patient) {
        patients.add(patient)
    }

    fun getPatient(id: Int): Patient? = patients.find { it.id == id }
}

// Remote data source (simulates API)
class RemotePatientDataSource {
    suspend fun fetchPatients(): List<Patient> {
        delay(1000) // simulate network
        return listOf(
            Patient(4, "سارا احمدی", 31),
            Patient(5, "رضا حسینی", 50)
        )
    }
}

// Repository — single source of truth
class PatientRepository(
    private val localDataSource: LocalPatientDataSource,
    private val remoteDataSource: RemotePatientDataSource
) {
    private val scope = kotlinx.coroutines.CoroutineScope(
        kotlinx.coroutines.SupervisorJob() + kotlinx.coroutines.Dispatchers.IO
    )
    private val _patients = MutableStateFlow<List<Patient>>(emptyList())
    val patients: StateFlow<List<Patient>> = _patients.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    init {
        loadPatients()
    }

    fun loadPatients() {
        scope.launch {
            _isLoading.value = true
            // Try remote first, fallback to local
            try {
                val remotePatients = remoteDataSource.fetchPatients()
                _patients.value = remotePatients
                // Cache in local
                remotePatients.forEach { localDataSource.addPatient(it) }
            } catch (e: Exception) {
                // Fallback to local
                _patients.value = localDataSource.getPatients()
            }
            _isLoading.value = false
        }
    }

    fun getPatient(id: Int): Patient? {
        return _patients.value.find { it.id == id } ?: localDataSource.getPatient(id)
    }

    fun addPatient(patient: Patient) {
        localDataSource.addPatient(patient)
        _patients.update { it + patient }
    }
}

// UiState
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class PatientsViewModel(
    private val repository: PatientRepository
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.patients.collect { patients ->
                _uiState.update { it.copy(patients = patients) }
            }
        }
        viewModelScope.launch {
            repository.isLoading.collect { isLoading ->
                _uiState.update { it.copy(isLoading = isLoading) }
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        val newPatient = Patient(
            id = (_uiState.value.patients.maxOfOrNull { it.id } ?: 0) + 1,
            name = name,
            age = age
        )
        repository.addPatient(newPatient)
    }

    fun refresh() {
        repository.loadPatients()
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Manual DI (will be replaced with Hilt in session 101)
        val localDataSource = LocalPatientDataSource()
        val remoteDataSource = RemotePatientDataSource()
        val repository = PatientRepository(localDataSource, remoteDataSource)
        val viewModelFactory = PatientsViewModelFactory(repository)

        setContent {
            MaterialTheme {
                val viewModel: PatientsViewModel = viewModel(factory = viewModelFactory)
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Patients", style = MaterialTheme.typography.headlineMedium)

                    if (uiState.isLoading) {
                        CircularProgressIndicator(modifier = Modifier.padding(top = 16.dp))
                    }

                    LazyColumn(modifier = Modifier.padding(top = 16.dp)) {
                        items(uiState.patients) { patient ->
                            Text("${patient.name} (${patient.age})", modifier = Modifier.padding(vertical = 4.dp))
                        }
                    }
                }
            }
        }
    }
}

// Simple factory for manual DI
class PatientsViewModelFactory(
    private val repository: PatientRepository
) : androidx.lifecycle.ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        if (modelClass.isAssignableFrom(PatientsViewModel::class.java)) {
            @Suppress("UNCHECKED_CAST")
            return PatientsViewModel(repository) as T
        }
        throw IllegalArgumentException("Unknown ViewModel class")
    }
}
