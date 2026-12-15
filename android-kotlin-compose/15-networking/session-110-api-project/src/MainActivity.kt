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
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import retrofit2.Retrofit
import retrofit2.http.Body
import retrofit2.http.DELETE
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path
import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import okhttp3.MediaType.Companion.toMediaType

// ===== Models =====
@Serializable
data class Patient(
    val id: Int = 0,
    val userId: Int = 0,
    val name: String,
    val email: String,
    val phone: String = "",
    val completed: Boolean = false
)

// ===== API =====
interface PatientApi {
    @GET("users")
    suspend fun getPatients(): List<Patient>

    @GET("users/{id}")
    suspend fun getPatient(@Path("id") id: Int): Patient

    @POST("users")
    suspend fun createPatient(@Body patient: Patient): Patient

    @DELETE("users/{id}")
    suspend fun deletePatient(@Path("id") id: Int)
}

object ApiClient {
    private const val BASE_URL = "https://jsonplaceholder.typicode.com/"
    val api: PatientApi by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .addConverterFactory(
                kotlinx.serialization.json.Json.asConverterFactory("application/json".toMediaType())
            )
            .build()
            .create(PatientApi::class.java)
    }
}

// ===== Result =====
sealed interface Result<out T> {
    data class Success<T>(val data: T) : Result<T>
    data class Error(val message: String) : Result<Nothing>
    data object Loading : Result<Nothing>
}

fun classifyError(e: Throwable): String = when (e) {
    is java.net.UnknownHostException -> "No internet connection"
    is java.net.SocketTimeoutException -> "Request timed out"
    else -> "Error: ${e.message}"
}

// ===== Local Store =====
class LocalPatientStore {
    private val patients = mutableMapOf<Int, Patient>()
    private val _patientsFlow = MutableStateFlow<List<Patient>>(emptyList())
    val patientsFlow: StateFlow<List<Patient>> = _patientsFlow.asStateFlow()

    fun getAll() = patients.values.toList()
    fun upsert(patient: Patient) {
        patients[patient.id] = patient
        _patientsFlow.value = patients.values.toList()
    }
    fun insertAll(list: List<Patient>) {
        patients.clear()
        list.forEach { patients[it.id] = it }
        _patientsFlow.value = patients.values.toList()
    }
    fun remove(id: Int) {
        patients.remove(id)
        _patientsFlow.value = patients.values.toList()
    }
}

// ===== Repository =====
class PatientRepository(
    private val api: PatientApi,
    private val localStore: LocalPatientStore
) {
    val patientsFlow = localStore.patientsFlow

    suspend fun refreshPatients(): Result<List<Patient>> {
        return try {
            val patients = api.getPatients()
            localStore.insertAll(patients)
            Result.Success(patients)
        } catch (e: Exception) {
            val cached = localStore.getAll()
            if (cached.isNotEmpty()) Result.Success(cached)
            else Result.Error(classifyError(e))
        }
    }

    suspend fun createPatient(name: String, email: String): Result<Patient> {
        return try {
            val patient = Patient(name = name, email = email)
            val created = api.createPatient(patient)
            localStore.upsert(created)
            Result.Success(created)
        } catch (e: Exception) {
            Result.Error(classifyError(e))
        }
    }

    suspend fun deletePatient(id: Int): Result<Unit> {
        return try {
            api.deletePatient(id)
            localStore.remove(id)
            Result.Success(Unit)
        } catch (e: Exception) {
            Result.Error(classifyError(e))
        }
    }
}

// ===== UI State =====
data class PatientsUiState(
    val patients: List<Patient> = emptyList(),
    val isLoading: Boolean = false,
    val isSyncing: Boolean = false,
    val error: String? = null,
    val hasLocalData: Boolean = false
)

// ===== ViewModel =====
class PatientsViewModel : ViewModel() {
    private val repository = PatientRepository(ApiClient.api, LocalPatientStore())
    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.patientsFlow.collect { patients ->
                _uiState.value = _uiState.value.copy(
                    patients = patients,
                    hasLocalData = patients.isNotEmpty()
                )
            }
        }
        refresh()
    }

    fun refresh() {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isSyncing = true)
            when (val result = repository.refreshPatients()) {
                is Result.Success -> { }
                is Result.Error -> _uiState.value = _uiState.value.copy(error = result.message)
                Result.Loading -> { }
            }
            _uiState.value = _uiState.value.copy(isSyncing = false)
        }
    }

    fun addPatient(name: String, email: String) {
        viewModelScope.launch {
            repository.createPatient(name, email)
        }
    }

    fun deletePatient(id: Int) {
        viewModelScope.launch {
            repository.deletePatient(id)
        }
    }
}

// ===== UI =====
@Composable
fun PatientCard(patient: Patient, onDelete: () -> Unit) {
    Card(modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(patient.name, style = MaterialTheme.typography.titleMedium)
                    Text(patient.email, style = MaterialTheme.typography.bodySmall)
                }
                Button(onClick = onDelete) {
                    Text("Delete")
                }
            }
        }
    }
}

@Composable
fun PatientsScreen(viewModel: PatientsViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic Patients", style = MaterialTheme.typography.headlineMedium)
        Row(
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Local: ${uiState.hasLocalData} | Syncing: ${uiState.isSyncing}")
            Button(onClick = { viewModel.refresh() }, modifier = Modifier.padding(start = 16.dp)) {
                Text("Refresh")
            }
        }
        uiState.error?.let {
            Text("Error: $it", color = MaterialTheme.colorScheme.error)
        }
        if (uiState.patients.isEmpty() && !uiState.isSyncing) {
            Text("No patients")
        } else {
            LazyColumn {
                items(uiState.patients) { patient ->
                    PatientCard(patient) { viewModel.deletePatient(patient.id) }
                }
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PatientsScreen()
            }
        }
    }
}
