package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// ============ DOMAIN LAYER ============

data class Patient(val id: Int, val name: String, val age: Int, val phone: String)

sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String) : Result<Nothing>()
    object Loading : Result<Nothing>()
}

interface PatientRepository {
    suspend fun getPatients(): Result<List<Patient>>
    suspend fun addPatient(name: String, age: Int, phone: String): Result<Patient>
    suspend fun deletePatient(id: Int): Result<Unit>
}

class GetPatientsUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(): Result<List<Patient>> = repository.getPatients()
}

class AddPatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(name: String, age: Int, phone: String): Result<Patient> {
        return repository.addPatient(name, age, phone)
    }
}

class DeletePatientUseCase(private val repository: PatientRepository) {
    suspend operator fun invoke(id: Int): Result<Unit> = repository.deletePatient(id)
}

// ============ DATA LAYER ============

class LocalPatientRepository : PatientRepository {
    private val patients = mutableListOf(
        Patient(1, "علی محمدی", 35, "09123456789"),
        Patient(2, "مریم رضایی", 28, "09351234567"),
        Patient(3, "حسین کریمی", 42, "09219876543")
    )

    override suspend fun getPatients(): Result<List<Patient>> {
        delay(500)
        return Result.Success(patients.toList())
    }

    override suspend fun addPatient(name: String, age: Int, phone: String): Result<Patient> {
        if (name.isBlank()) return Result.Error("نام الزامی است")
        if (age !in 1..120) return Result.Error("سن نامعتبر است")
        if (phone.length != 11) return Result.Error("تلفن نامعتبر است")
        val patient = Patient(id = patients.size + 1, name = name, age = age, phone = phone)
        patients.add(patient)
        return Result.Success(patient)
    }

    override suspend fun deletePatient(id: Int): Result<Unit> {
        patients.removeAll { it.id == id }
        return Result.Success(Unit)
    }
}

// ============ PRESENTATION LAYER ============

data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null,
    val successMessage: String? = null
)

class PatientsViewModel(
    private val getPatientsUseCase: GetPatientsUseCase,
    private val addPatientUseCase: AddPatientUseCase,
    private val deletePatientUseCase: DeletePatientUseCase
) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        loadPatients()
    }

    fun loadPatients() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            when (val result = getPatientsUseCase()) {
                is Result.Success -> _uiState.update {
                    it.copy(patients = result.data, isLoading = false)
                }
                is Result.Error -> _uiState.update {
                    it.copy(isLoading = false, error = result.message)
                }
                is Result.Loading -> _uiState.update { it.copy(isLoading = true) }
            }
        }
    }

    fun addPatient(name: String, age: Int, phone: String) {
        viewModelScope.launch {
            when (val result = addPatientUseCase(name, age, phone)) {
                is Result.Success -> {
                    _uiState.update { it.copy(successMessage = "بیمار اضافه شد") }
                    loadPatients()
                }
                is Result.Error -> _uiState.update { it.copy(error = result.message) }
                is Result.Loading -> { }
            }
        }
    }

    fun deletePatient(id: Int) {
        viewModelScope.launch {
            when (val result = deletePatientUseCase(id)) {
                is Result.Success -> loadPatients()
                is Result.Error -> _uiState.update { it.copy(error = result.message) }
                is Result.Loading -> { }
            }
        }
    }

    fun clearMessages() {
        _uiState.update { it.copy(error = null, successMessage = null) }
    }
}

// ============ UI LAYER ============

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Manual DI
        val repository: PatientRepository = LocalPatientRepository()
        val viewModel = PatientsViewModel(
            getPatientsUseCase = GetPatientsUseCase(repository),
            addPatientUseCase = AddPatientUseCase(repository),
            deletePatientUseCase = DeletePatientUseCase(repository)
        )

        setContent {
            MaterialTheme {
                val uiState by viewModel.uiState.collectAsState()
                var name by remember { mutableStateOf("") }
                var age by remember { mutableStateOf("") }
                var phone by remember { mutableStateOf("") }

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Patients", style = MaterialTheme.typography.headlineMedium)

                    if (uiState.isLoading) {
                        CircularProgressIndicator(modifier = Modifier.padding(8.dp))
                    }

                    uiState.error?.let { error ->
                        Text(error, color = MaterialTheme.colorScheme.error)
                    }

                    uiState.successMessage?.let { msg ->
                        Text(msg, color = MaterialTheme.colorScheme.primary)
                    }

                    OutlinedTextField(
                        value = name,
                        onValueChange = { name = it },
                        label = { Text("Name") },
                        modifier = Modifier.fillMaxWidth().padding(top = 8.dp)
                    )
                    OutlinedTextField(
                        value = age,
                        onValueChange = { age = it.filter { c -> c.isDigit() } },
                        label = { Text("Age") },
                        modifier = Modifier.fillMaxWidth().padding(top = 4.dp)
                    )
                    OutlinedTextField(
                        value = phone,
                        onValueChange = { phone = it.filter { c -> c.isDigit() }.take(11) },
                        label = { Text("Phone") },
                        modifier = Modifier.fillMaxWidth().padding(top = 4.dp)
                    )
                    Button(
                        onClick = {
                            viewModel.addPatient(name, age.toIntOrNull() ?: 0, phone)
                            name = ""
                            age = ""
                            phone = ""
                        },
                        modifier = Modifier.padding(top = 8.dp)
                    ) {
                        Text("Add Patient")
                    }

                    LazyColumn(modifier = Modifier.padding(top = 16.dp)) {
                        items(uiState.patients) { patient ->
                            Card(modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
                                Row(
                                    modifier = Modifier.padding(16.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(patient.name, style = MaterialTheme.typography.titleMedium)
                                        Text("${patient.age} سال - ${patient.phone}", style = MaterialTheme.typography.bodySmall)
                                    }
                                    Button(onClick = { viewModel.deletePatient(patient.id) }) {
                                        Text("Delete")
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
