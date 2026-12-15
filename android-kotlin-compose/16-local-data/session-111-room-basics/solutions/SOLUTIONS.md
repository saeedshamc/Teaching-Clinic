# راه‌حل تمرین‌های جلسه ۱۱۱

## آسان

```kotlin
@Entity(tableName = "patients")
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int
)

@Dao
interface PatientDao {
    @Query("SELECT * FROM patients")
    fun getAllPatients(): Flow<List<PatientEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)
}
```

## متوسط

```kotlin
@Database(entities = [PatientEntity::class], version = 1)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao
}
```

## سخت

```kotlin
class PatientsViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = PatientRepository(
        DatabaseProvider.getDatabase(application).patientDao()
    )
    val patients = repository.patients
}
```
