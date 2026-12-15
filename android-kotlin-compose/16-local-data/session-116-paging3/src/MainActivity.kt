package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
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
import androidx.paging.Pager
import androidx.paging.PagingConfig
import androidx.paging.PagingData
import androidx.paging.cachedIn
import androidx.paging.compose.collectAsLazyPagingItems
import androidx.paging.compose.itemKey
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.launch

// ===== Entity =====
@Entity(tableName = "patients")
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val diagnosis: String
)

// ===== DAO with Paging =====
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY id")
    fun getPatients(): androidx.paging.PagingSource<Int, PatientEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatients(patients: List<PatientEntity>)

    @Query("SELECT COUNT(*) FROM patients")
    suspend fun getCount(): Int
}

// ===== Database =====
@Database(entities = [PatientEntity::class], version = 1, exportSchema = false)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao

    companion object {
        @Volatile
        private var INSTANCE: ClinicDatabase? = null

        fun getDatabase(context: android.content.Context): ClinicDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    ClinicDatabase::class.java,
                    "clinic.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}

// ===== Repository =====
class PatientRepository(private val dao: PatientDao) {
    fun getPatients(): Flow<PagingData<PatientEntity>> {
        return Pager(
            config = PagingConfig(
                pageSize = 20,
                enablePlaceholders = false
            ),
            pagingSourceFactory = { dao.getPatients() }
        ).flow
    }

    suspend fun seedData() {
        if (dao.getCount() == 0) {
            val patients = (1..100).map { i ->
                PatientEntity(
                    name = "Patient $i",
                    age = 20 + (i % 50),
                    diagnosis = "Condition $i"
                )
            }
            dao.insertPatients(patients)
        }
    }
}

// ===== ViewModel =====
class PatientsViewModel(application: android.app.Application) : ViewModel() {
    private val repository = PatientRepository(
        ClinicDatabase.getDatabase(application).patientDao()
    )

    val patients = repository.getPatients().cachedIn(viewModelScope)

    init {
        viewModelScope.launch {
            repository.seedData()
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
    val patients = viewModel.patients.collectAsLazyPagingItems()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Paging 3 Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Items loaded: ${patients.itemCount}")

        LazyColumn {
            items(
                count = patients.itemCount,
                key = patients.itemKey { it.id }
            ) { index ->
                patients[index]?.let { patient ->
                    PatientCard(patient)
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
                PatientsScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { PatientsViewModel(application) }
                    })
                )
            }
        }
    }
}
