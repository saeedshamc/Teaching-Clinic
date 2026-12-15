# جلسه ۱۱۱ — Room مبانی

## اهداف یادگیری

- Room را راه‌اندازی کنید — dependencies، KSP، `@Database`.
- `@Entity` برای data models.
- `@Dao` با `@Query`، `@Insert`، `@Update`، `@Delete`.
- `RoomDatabase` و `Room.databaseBuilder`.
- Repository pattern با Flow.
- `AndroidViewModel` برای database access.

## پیش‌نیازها

- جلسهٔ ۱۱۰ کامل شده باشد.
- Coroutines و Flow را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
// libs.versions.toml
room = "2.6.1"
ksp = "2.0.21-1.0.28"

[libraries]
room-runtime = { group = "androidx.room", name = "room-runtime", version.ref = "room" }
room-ktx = { group = "androidx.room", name = "room-ktx", version.ref = "room" }
room-compiler = { group = "androidx.room", name = "room-compiler", version.ref = "room" }

[plugins]
ksp = { id = "com.google.devtools.ksp", version.ref = "ksp" }
```

```kotlin
// app/build.gradle.kts
plugins {
    alias(libs.plugins.ksp)
}
dependencies {
    implementation(libs.room.runtime)
    implementation(libs.room.ktx)
    ksp(libs.room.compiler)
}
```

---

## بخش ۲ — Entity

```kotlin
@Entity(tableName = "patients")
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val diagnosis: String,
    val createdAt: Long = System.currentTimeMillis()
)
```

| Annotation | کاربرد |
|---|---|
| `@Entity` | Define table |
| `@PrimaryKey` | Primary key |
| `@ColumnInfo` | Custom column name |
| `@Ignore` | Skip field |
| `@Embedded` | Nested object |
| `@Relation` | Relationship |

---

## بخش ۳ — DAO

```kotlin
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY createdAt DESC")
    fun getAllPatients(): Flow<List<PatientEntity>>

    @Query("SELECT * FROM patients WHERE id = :id")
    suspend fun getPatientById(id: Int): PatientEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)

    @Update
    suspend fun updatePatient(patient: PatientEntity)

    @Query("DELETE FROM patients WHERE id = :id")
    suspend fun deletePatient(id: Int)

    @Query("SELECT COUNT(*) FROM patients")
    suspend fun getPatientCount(): Int
}
```

| Annotation | کاربرد |
|---|---|
| `@Query` | Custom SQL |
| `@Insert` | Insert with conflict strategy |
| `@Update` | Update existing |
| `@Delete` | Delete by entity |
| `@Upsert` | Insert or update |

---

## بخش ۴ — Database

```kotlin
@Database(entities = [PatientEntity::class], version = 1, exportSchema = false)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao
}

object DatabaseProvider {
    private var database: ClinicDatabase? = null

    fun getDatabase(context: Context): ClinicDatabase {
        return database ?: synchronized(this) {
            database ?: Room.databaseBuilder(
                context.applicationContext,
                ClinicDatabase::class.java,
                "clinic.db"
            ).build().also { database = it }
        }
    }
}
```

---

## بخش ۵ — Repository و ViewModel

```kotlin
class PatientRepository(private val dao: PatientDao) {
    val patients: Flow<List<PatientEntity>> = dao.getAllPatients()

    suspend fun addPatient(name: String, age: Int, diagnosis: String) {
        dao.insertPatient(PatientEntity(name = name, age = age, diagnosis = diagnosis))
    }

    suspend fun deletePatient(id: Int) {
        dao.deletePatient(id)
    }
}

class PatientsViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = PatientRepository(
        DatabaseProvider.getDatabase(application).patientDao()
    )
    val patients = repository.patients
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget KSP plugin | `ksp` برای Room compiler |
| `kapt` برای Room | `ksp` را استفاده کنید |
| main thread query | `suspend` یا `Flow` برای async |
| forget `exportSchema` | `false` برای simple projects |
| database on main thread | `Room.databaseBuilder` در background |
| forget version | `version` را برای migrations افزایش دهید |

---

## جمع‌بندی

در این جلسه Room مبانی، `@Entity`، `@Dao`، `@Database` و repository pattern را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-112-room-relations-flow/` — Relations و Flow در Room
