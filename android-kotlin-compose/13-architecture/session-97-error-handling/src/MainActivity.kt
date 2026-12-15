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

// Result type for error handling
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val exception: Throwable, val message: String = exception.message ?: "Unknown error") : Result<Nothing>()
    object Loading : Result<Nothing>()
}

// Custom exceptions
data class Patient(val id: Int, val name: String, val age: Int)

class PatientNotFoundException(id: Int) : Exception("Patient with id $id not found")
class InvalidPatientException(message: String) : Exception(message)

class PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28)
    )

    suspend fun getPatients(): Result<List<Patient>> {
        return try {
            // Simulate network delay
            kotlinx.coroutines.delay(500)
            Result.Success(patients.toList())
        } catch (e: Exception) {
            Result.Error(e)
        }
    }

    suspend fun getPatientById(id: Int): Result<Patient> {
        return try {
            val patient = patients.find { it.id == id }
                ?: throw PatientNotFoundException(id)
            Result.Success(patient)
        } catch (e: PatientNotFoundException) {
            Result.Error(e, "بیمار یافت نشد")
        } catch (e: Exception) {
            Result.Error(e)
        }
    }

    suspend fun addPatient(name: String, age: Int): Result<Patient> {
        return try {
            if (name.isBlank()) throw InvalidPatientException("نام الزامی است")
            if (age !in 1..120) throw InvalidPatientException("سن باید بین ۱ تا ۱۲۰ باشد")
            val patient = Patient(id = patients.size + 1, name = name, age = age)
            patients.add(patient)
            Result.Success(patient)
        } catch (e: InvalidPatientException) {
            Result.Error(e, e.message ?: "خطای اعتبارسنجی")
        } catch (e: Exception) {
            Result.Error(e)
        }
    }
}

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
        loadPatients()
    }

    fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            when (val result = repository.getPatients()) {
                is Result.Success -> {
                    _uiState.update {
                        it.copy(
                            patients = result.data,
                            isLoading = false,
                            error = null
                        )
                    }
                }
                is Result.Error -> {
                    _uiState.update {
                        it.copy(
                            isLoading = false,
                            error = result.message
                        )
                    }
                }
                is Result.Loading -> {
                    _uiState.update { it.copy(isLoading = true) }
                }
            }
        }
    }

    fun getPatient(id: Int) {
        viewModelScope.launch {
            when (val result = repository.getPatientById(id)) {
                is Result.Success -> {
                    _uiState.update { it.copy(error = null) }
                    // Handle success
                }
                is Result.Error -> {
                    _uiState.update { it.copy(error = result.message) }
                }
                is Result.Loading -> { }
            }
        }
    }

    fun addPatient(name: String, age: Int) {
        viewModelScope.launch {
            when (val result = repository.addPatient(name, age)) {
                is Result.Success -> {
                    loadPatients()
                }
                is Result.Error -> {
                    _uiState.update { it.copy(error = result.message) }
                }
                is Result.Loading -> { }
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val viewModel = PatientsViewModel(PatientRepository())

        setContent {
            MaterialTheme {
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Error Handling Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Patients: ${uiState.patients.size}")
                    Text("Loading: ${uiState.isLoading}")
                    Text("Error: ${uiState.error ?: "None"}")

                    Button(onClick = { viewModel.getPatient(99) }, modifier = Modifier.padding(top = 16.dp)) {
                        Text("Get Patient 99 (Error)")
                    }
                    Button(onClick = { viewModel.addPatient("", 30) }) {
                        Text("Add Patient (Invalid)")
                    }
                    Button(onClick = { viewModel.addPatient("Test", 30) }) {
                        Text("Add Patient (Valid)")
                    }
                    Button(onClick = { viewModel.loadPatients() }) {
                        Text("Reload")
                    }
                }
            }
        }
    }
}
