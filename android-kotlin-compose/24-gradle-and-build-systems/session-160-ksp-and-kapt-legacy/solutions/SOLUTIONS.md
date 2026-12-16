# راه‌حل تمرین‌های جلسه ۱۶۰

## آسان

```kotlin
plugins {
    alias(libs.plugins.ksp)  // NOT kapt
}

dependencies {
    ksp(libs.room.compiler)  // NOT kapt
}
```

## متوسط

```kotlin
@Entity(tableName = "patients")
data class Patient(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val age: Int
)

@Dao
interface PatientDao {
    @Insert suspend fun insert(patient: Patient)
    @Query("SELECT * FROM patients") suspend fun getAll(): List<Patient>
}
```

## سخت

```kotlin
// OLD (kapt)
kapt(libs.hilt.compiler)
// NEW (KSP)
ksp(libs.hilt.compiler)
```
