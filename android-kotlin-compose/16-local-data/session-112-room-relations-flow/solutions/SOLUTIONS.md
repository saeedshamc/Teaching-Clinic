# راه‌حل تمرین‌های جلسه ۱۱۲

## آسان

```kotlin
data class DoctorWithPatients(
    @Embedded val doctor: DoctorEntity,
    @Relation(parentColumn = "id", entityColumn = "doctorId")
    val patients: List<PatientEntity>
)
```

## متوسط

```kotlin
@Dao
interface DoctorDao {
    @Transaction
    @Query("SELECT * FROM doctors")
    fun getDoctorsWithPatients(): Flow<List<DoctorWithPatients>>
}
```

## سخت

```kotlin
@Entity(
    foreignKeys = [ForeignKey(
        entity = DoctorEntity::class,
        parentColumns = ["id"],
        childColumns = ["doctorId"],
        onDelete = ForeignKey.CASCADE
    )]
)
data class PatientEntity(...)
```
