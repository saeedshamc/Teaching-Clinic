# جلسه ۱۱۲ — Relations و Flow در Room

## اهداف یادگیری

- `@Relation` برای one-to-many و many-to-one.
- `@Embedded` برای nested objects.
- `@ForeignKey` با cascade options.
- `@Transaction` برای complex queries.
- `Flow` برای reactive queries.
- Multiple DAOs و Database.

## پیش‌نیازها

- جلسهٔ ۱۱۱ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Relations

### One-to-Many (Doctor → Patients)

```kotlin
@Entity(tableName = "doctors")
data class DoctorEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val specialty: String
)

@Entity(
    tableName = "patients",
    foreignKeys = [ForeignKey(
        entity = DoctorEntity::class,
        parentColumns = ["id"],
        childColumns = ["doctorId"],
        onDelete = ForeignKey.CASCADE
    )]
)
data class PatientEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val name: String,
    val age: Int,
    val doctorId: Int
)

// Relation class
data class DoctorWithPatients(
    @Embedded val doctor: DoctorEntity,
    @Relation(
        parentColumn = "id",
        entityColumn = "doctorId"
    )
    val patients: List<PatientEntity>
)
```

### Many-to-One (Patient → Doctor)

```kotlin
data class PatientWithDoctor(
    @Embedded val patient: PatientEntity,
    @Relation(
        parentColumn = "doctorId",
        entityColumn = "id"
    )
    val doctor: DoctorEntity?
)
```

---

## بخش ۲ — DAO with Relations

```kotlin
@Dao
interface DoctorDao {
    @Transaction
    @Query("SELECT * FROM doctors")
    fun getDoctorsWithPatients(): Flow<List<DoctorWithPatients>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDoctor(doctor: DoctorEntity): Long
}

@Dao
interface PatientDao {
    @Transaction
    @Query("SELECT * FROM patients")
    fun getPatientsWithDoctors(): Flow<List<PatientWithDoctor>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPatient(patient: PatientEntity)
}
```

---

## بخش ۳ — Flow Queries

```kotlin
@Query("SELECT * FROM patients ORDER BY name")
fun getAllPatients(): Flow<List<PatientEntity>>

@Query("SELECT * FROM patients WHERE doctorId = :doctorId")
fun getPatientsByDoctor(doctorId: Int): Flow<List<PatientEntity>>
```

`Flow` به‌صورت خودکار هر تغییر در table را emit می‌کند.

---

## بخش ۴ — Database با Multiple DAOs

```kotlin
@Database(
    entities = [DoctorEntity::class, PatientEntity::class],
    version = 1,
    exportSchema = false
)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun doctorDao(): DoctorDao
    abstract fun patientDao(): PatientDao
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `@Transaction` | برای relations لازم است |
| forget `@Embedded` | برای parent entity لازم است |
| `@Relation` بدون `parentColumn`/`entityColumn` | هر دو را مشخص کنید |
| forget `ForeignKey` | برای referential integrity |
| `Flow` در main thread | Room آن را handle می‌کند |

---

## جمع‌بندی

در این جلسه `@Relation`، `@Embedded`، `@ForeignKey`، `@Transaction` و `Flow` queries را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-113-room-migrations/` — Migration در Room
