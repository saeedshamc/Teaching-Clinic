# جلسه ۱۶۰ — KSP و kapt قدیمی

## اهداف یادگیری

- KSP (Kotlin Symbol Processing) چیست.
- چرا kapt قدیمی است.
- Migration از kapt به KSP.
- Room + KSP example.
- Hilt + KSP.

## پیش‌نیازها

- آشنایی با annotation processing.
- Room basics (جلسهٔ ۱۱۱).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — kapt vs KSP

| | kapt | KSP |
|---|---|---|
| Mechanism | Java stubs → javac | Direct Kotlin analysis |
| Speed | Slower | ۲ برابر سریع‌تر |
| Incremental | Limited | Full |
| Kotlin features | Some broken | Full |

---

## بخش ۲ — Migration

```kotlin
// OLD
plugins { alias(libs.plugins.kapt) }
dependencies { kapt(libs.room.compiler) }

// NEW
plugins { alias(libs.plugins.ksp) }
dependencies { ksp(libs.room.compiler) }
```

برای Hilt:

```kotlin
// OLD
kapt(libs.hilt.compiler)

// NEW
ksp(libs.hilt.compiler)
```

---

## بخش ۳ — Room + KSP Example

```kotlin
@Entity(tableName = "patients")
data class Patient(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val age: Int
)

@Dao
interface PatientDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(patient: Patient)

    @Query("SELECT * FROM patients")
    suspend fun getAll(): List<Patient>
}

@Database(entities = [Patient::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao
}
```

KSP `PatientDao_Impl` و `AppDatabase_Impl` را generate می‌کند.

---

## بخش 4 — KSP Version

```toml
[versions]
ksp = "2.0.21-1.0.28"  # must match Kotlin version

[plugins]
ksp = { id = "com.google.devtools.ksp", version.ref = "ksp" }
```

KSP version باید با Kotlin version سازگار باشد.

---

## بخش 5 — Common Mistakes

| اشتباه | درست |
|---|---|
| `kapt` برای library جدید | `ksp` استفاده کنید |
| KSP version mismatch | با Kotlin version هماهنگ کنید |
| `kapt` و `ksp` همزمان | فقط `ksp` |
| بدون `ksp()` dependency | `ksp(libs.room.compiler)` لازم است |
| kapt برای Hilt | `ksp(libs.hilt.compiler)` |

---

## جمع‌بندی

در این جلسه KSP و migration از kapt را یاد گرفتید.

**جلسهٔ بعد:** `24-gradle-and-build-systems/session-161-build-variants-flavors/` — Build Variants و Flavors
