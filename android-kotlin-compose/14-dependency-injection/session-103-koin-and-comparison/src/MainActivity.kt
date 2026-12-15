package com.example.template

import android.app.Application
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
import kotlinx.coroutines.launch
import org.koin.android.ext.android.inject
import org.koin.android.ext.koin.androidContext
import org.koin.androidx.viewmodel.dsl.viewModel
import org.koin.core.context.startKoin
import org.koin.dsl.module

// Domain
data class Patient(val id: Int, val name: String, val age: Int)

// Data layer
class PatientApi {
    fun fetchPatients(): List<Patient> = listOf(
        Patient(1, "علی محمدی", 35),
        Patient(2, "مریم رضایی", 28)
    )
}

class PatientRepository(private val api: PatientApi) {
    fun getPatients(): List<Patient> = api.fetchPatients()
}

// Use case
class GetPatientsUseCase(private val repository: PatientRepository) {
    operator fun invoke(): List<Patient> = repository.getPatients()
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
            _uiState.value = _uiState.value.copy(isLoading = true)
            val patients = getPatientsUseCase()
            _uiState.value = _uiState.value.copy(patients = patients, isLoading = false)
        }
    }
}

// Koin modules
val appModule = module {
    single { PatientApi() }
    single { PatientRepository(get()) }
    factory { GetPatientsUseCase(get()) }
    viewModel { PatientsViewModel(get()) }
}

// Koin Application
class ClinicApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        startKoin {
            androidContext(this@ClinicApplication)
            modules(appModule)
        }
    }
}

// Activity with Koin
class MainActivity : ComponentActivity() {
    private val viewModel: PatientsViewModel by inject()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Koin Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Loading: ${uiState.isLoading}")
                    uiState.patients.forEach { patient ->
                        Text("${patient.name} (${patient.age})", modifier = Modifier.padding(vertical = 4.dp))
                    }
                }
            }
        }
    }
}
