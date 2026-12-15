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
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

// ===== Version 1 Entity (old schema) =====
// Original: id, name, age, diagnosis

// ===== Version 2 Entity (current schema) =====
@Entity(tableName = "patients")
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val diagnosis: String,
    val phone: String = "",           // NEW in v2
    val isVip: Boolean = false        // NEW in v2
)

// ===== DAO =====
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients")
    suspend fun getAllPatients(): List<PatientEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)

    @Query("UPDATE patients SET isVip = :isVip WHERE id = :id")
    suspend fun updateVipStatus(id: Int, isVip: Boolean)
}

// ===== Migration =====
val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("ALTER TABLE patients ADD COLUMN phone TEXT NOT NULL DEFAULT ''")
        database.execSQL("ALTER TABLE patients ADD COLUMN isVip INTEGER NOT NULL DEFAULT 0")
    }
}

// For adding index
val MIGRATION_2_3 = object : Migration(2, 3) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("CREATE INDEX IF NOT EXISTS index_patients_name ON patients(name)")
    }
}

// ===== Database =====
@Database(entities = [PatientEntity::class], version = 2, exportSchema = true)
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
                )
                    .addMigrations(MIGRATION_1_2, MIGRATION_2_3)
                    // .fallbackToDestructiveMigration() // DANGER: deletes all data
                    .build()
                    .also { INSTANCE = it }
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Room Migration Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Database version: 2")
                    Text("Migration: 1 → 2 adds phone and isVip columns")
                }
            }
        }
    }
}
