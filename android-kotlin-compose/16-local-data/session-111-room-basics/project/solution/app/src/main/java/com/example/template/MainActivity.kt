package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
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
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.Update
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// ===== Entity =====
@Entity(tableName = "patients")
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val diagnosis: String,
    val createdAt: Long = System.currentTimeMillis()
)

// ===== DAO =====
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY createdAt DESC")
    fun getAllPatients(): Flow<List<PatientEntity>>

    @Query("SELECT * FROM patients WHERE id = :id")
    suspend fun getPatientById(id: Int): PatientEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(patients: List<PatientEntity>)

    @Update
    suspend fun updatePatient(patient: PatientEntity)

    @Query("DELETE FROM patients WHERE id = :id")
    suspend fun deletePatient(id: Int)

    @Query("SELECT COUNT(*) FROM patients")
    suspend fun getPatientCount(): Int
}

// ===== Database =====
@Database(entities = [PatientEntity::class], version = 1, exportSchema = false)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao
}

// ===== Database Instance =====
object DatabaseProvider {
    private var database: ClinicDatabase? = null

    fun getDatabase(context: android.content.Context): ClinicDatabase {
        return database ?: synchronized(this) {
            database ?: Room.databaseBuilder(
                context.applicationContext,
                ClinicDatabase::class.java,
                "clinic.db"
            ).build().also { database = it }
        }
    }
}

// ===== Repository =====
class PatientRepository(private val dao: PatientDao) {
    val patients: Flow<List<PatientEntity>> = dao.getAllPatients()

    suspend fun addPatient(name: String, age: Int, diagnosis: String) {
        dao.insertPatient(PatientEntity(name = name, age = age, diagnosis = diagnosis))
    }

    suspend fun updatePatient(patient: PatientEntity) {
        dao.updatePatient(patient)
    }

    suspend fun deletePatient(id: Int) {
        dao.deletePatient(id)
    }

    suspend fun getPatientCount(): Int = dao.getPatientCount()
}

// ===== UI State =====
data class PatientsUiState(
    val patients: List<PatientEntity> = emptyList(),
    val count: Int = 0
)

// ===== ViewModel =====
class PatientsViewModel(application: android.app.Application) : ViewModel() {
    private val repository = PatientRepository(
        DatabaseProvider.getDatabase(application).patientDao()
    )

    private val _uiState = MutableStateFlow(PatientsUiState())
    val uiState: StateFlow<PatientsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.patients.collect { patients ->
                _uiState.value = _uiState.value.copy(
                    patients = patients,
                    count = patients.size
                )
            }
        }
    }

    fun addPatient(name: String, age: Int, diagnosis: String) {
        viewModelScope.launch {
            repository.addPatient(name, age, diagnosis)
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
fun PatientCard(patient: PatientEntity) {
    Card(modifier = Modifier.fillMaxSize().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(patient.name, style = MaterialTheme.typography.titleMedium)
            Text("Age: ${patient.age}", style = MaterialTheme.typography.bodySmall)
            Text("Diagnosis: ${patient.diagnosis}", style = MaterialTheme.typography.bodySmall)
        }
    }
}

@Composable
fun PatientsScreen(viewModel: PatientsViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic Patients", style = MaterialTheme.typography.headlineMedium)
        Text("Total: ${uiState.count}", style = MaterialTheme.typography.bodyLarge)
        LazyColumn {
            items(uiState.patients) { patient ->
                PatientCard(patient)
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PatientsScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { PatientsViewModel(application) }
                    })
                )
            }
        }
    }
}
