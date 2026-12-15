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
import androidx.room.Embedded
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Relation
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.Transaction
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// ===== Entities =====
@Entity(tableName = "doctors")
data class DoctorEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val specialty: String
)

@Entity(
    tableName = "patients",
    foreignKeys = [androidx.room.ForeignKey(
        entity = DoctorEntity::class,
        parentColumns = ["id"],
        childColumns = ["doctorId"],
        onDelete = androidx.room.ForeignKey.CASCADE
    )]
)
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val doctorId: Int
)

// ===== Relation =====
data class DoctorWithPatients(
    @Embedded val doctor: DoctorEntity,
    @Relation(
        parentColumn = "id",
        entityColumn = "doctorId"
    )
    val patients: List<PatientEntity>
)

data class PatientWithDoctor(
    @Embedded val patient: PatientEntity,
    @Relation(
        parentColumn = "doctorId",
        entityColumn = "id"
    )
    val doctor: DoctorEntity?
)

// ===== DAOs =====
@Dao
interface DoctorDao {
    @Transaction
    @Query("SELECT * FROM doctors")
    fun getDoctorsWithPatients(): Flow<List<DoctorWithPatients>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDoctor(doctor: DoctorEntity): Long

    @Query("SELECT * FROM doctors WHERE id = :id")
    suspend fun getDoctorById(id: Int): DoctorEntity?
}

@Dao
interface PatientDao {
    @Transaction
    @Query("SELECT * FROM patients")
    fun getPatientsWithDoctors(): Flow<List<PatientWithDoctor>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)
}

// ===== Database =====
@Database(
    entities = [DoctorEntity::class, PatientEntity::class],
    version = 1,
    exportSchema = false
)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun doctorDao(): DoctorDao
    abstract fun patientDao(): PatientDao
}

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
class ClinicRepository(
    private val doctorDao: DoctorDao,
    private val patientDao: PatientDao
) {
    val doctorsWithPatients: Flow<List<DoctorWithPatients>> = doctorDao.getDoctorsWithPatients()
    val patientsWithDoctors: Flow<List<PatientWithDoctor>> = patientDao.getPatientsWithDoctors()

    suspend fun addDoctor(name: String, specialty: String): Long {
        return doctorDao.insertDoctor(DoctorEntity(name = name, specialty = specialty))
    }

    suspend fun addPatient(name: String, age: Int, doctorId: Int) {
        patientDao.insertPatient(PatientEntity(name = name, age = age, doctorId = doctorId))
    }
}

// ===== UI State =====
data class ClinicUiState(
    val doctorsWithPatients: List<DoctorWithPatients> = emptyList(),
    val patientsWithDoctors: List<PatientWithDoctor> = emptyList()
)

// ===== ViewModel =====
class ClinicViewModel(application: android.app.Application) : ViewModel() {
    private val repository = ClinicRepository(
        DatabaseProvider.getDatabase(application).doctorDao(),
        DatabaseProvider.getDatabase(application).patientDao()
    )

    private val _uiState = MutableStateFlow(ClinicUiState())
    val uiState: StateFlow<ClinicUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.doctorsWithPatients.collect { doctors ->
                _uiState.value = _uiState.value.copy(doctorsWithPatients = doctors)
            }
        }
        viewModelScope.launch {
            repository.patientsWithDoctors.collect { patients ->
                _uiState.value = _uiState.value.copy(patientsWithDoctors = patients)
            }
        }
    }
}

// ===== UI =====
@Composable
fun DoctorCard(doctorWithPatients: DoctorWithPatients) {
    Card(modifier = Modifier.fillMaxSize().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Dr. ${doctorWithPatients.doctor.name}", style = MaterialTheme.typography.titleMedium)
            Text("Specialty: ${doctorWithPatients.doctor.specialty}", style = MaterialTheme.typography.bodySmall)
            Text("Patients: ${doctorWithPatients.patients.size}", style = MaterialTheme.typography.bodySmall)
            doctorWithPatients.patients.forEach { patient ->
                Text("  - ${patient.name} (${patient.age})", style = MaterialTheme.typography.bodySmall)
            }
        }
    }
}

@Composable
fun PatientCard(patientWithDoctor: PatientWithDoctor) {
    Card(modifier = Modifier.fillMaxSize().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(patientWithDoctor.patient.name, style = MaterialTheme.typography.titleMedium)
            Text("Age: ${patientWithDoctor.patient.age}", style = MaterialTheme.typography.bodySmall)
            Text("Doctor: ${patientWithDoctor.doctor?.name ?: "Unknown"}", style = MaterialTheme.typography.bodySmall)
        }
    }
}

@Composable
fun ClinicScreen(viewModel: ClinicViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Clinic Relations", style = MaterialTheme.typography.headlineMedium)
        LazyColumn {
            items(uiState.doctorsWithPatients) { doctor ->
                DoctorCard(doctor)
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ClinicScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { ClinicViewModel(application) }
                    })
                )
            }
        }
    }
}
