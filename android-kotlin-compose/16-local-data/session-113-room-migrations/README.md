# جلسه ۱۱۳ — Migration در Room

## اهداف یادگیری

- چرا migration لازم است — schema changes.
- `Migration` class و `migrate()` method.
- `addMigrations` در `Room.databaseBuilder`.
- `fallbackToDestructiveMigration` — خطرات.
- `exportSchema` برای schema JSON.
- Migration testing با `MigrationTestHelper`.

## پیش‌نیازها

- جلسهٔ ۱۱۲ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Migration؟

وقتی schema database را تغییر می‌دهید (اضافه/حذف column، تغییر type)، Room نمی‌تواند به‌طور خودکار migrate کند. بدون migration، app crash می‌کند یا data از دست می‌رود.

---

## بخش ۲ — Migration Class

```kotlin
val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("ALTER TABLE patients ADD COLUMN phone TEXT NOT NULL DEFAULT ''")
        database.execSQL("ALTER TABLE patients ADD COLUMN isVip INTEGER NOT NULL DEFAULT 0")
    }
}
```

### برای اضافه کردن index

```kotlin
val MIGRATION_2_3 = object : Migration(2, 3) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("CREATE INDEX IF NOT EXISTS index_patients_name ON patients(name)")
    }
}
```

---

## بخش ۳ — Database با Migrations

```kotlin
@Database(entities = [PatientEntity::class], version = 2, exportSchema = true)
abstract class ClinicDatabase : RoomDatabase() {
    abstract fun patientDao(): PatientDao

    companion object {
        fun getDatabase(context: Context): ClinicDatabase {
            return Room.databaseBuilder(
                context.applicationContext,
                ClinicDatabase::class.java,
                "clinic.db"
            )
                .addMigrations(MIGRATION_1_2, MIGRATION_2_3)
                // .fallbackToDestructiveMigration() // DANGER
                .build()
        }
    }
}
```

---

## بخش ۴ — fallbackToDestructiveMigration

```kotlin
.fallbackToDestructiveMigration()
```

وقتی migration پیدا نشود، database را پاک و دوباره می‌سازد. **فقط برای development** — در production data از دست می‌رود.

```kotlin
.fallbackToDestructiveMigrationOnDowngrade() // برای downgrade
```

---

## بخش ۵ — exportSchema

```kotlin
@Database(entities = [PatientEntity::class], version = 2, exportSchema = true)
```

Schema JSON در `app/schemas/` ذخیره می‌شود. برای migration testing و version control مفید است.

```kotlin
// app/build.gradle.kts
ksp {
    arg("room.schemaLocation", "$projectDir/schemas")
}
```

---

## بخش ۶ — Migration Testing

```kotlin
// build.gradle.kts
dependencies {
    androidTestImplementation(libs.androidx.room.testing)
}
```

```kotlin
@RunWith(AndroidJUnit4::class)
class MigrationTest {
    @get:Rule
    val helper = MigrationTestHelper(
        InstrumentationRegistry.getInstrumentation(),
        ClinicDatabase::class.java
    )

    @Test
    fun migrate1To2() {
        helper.createDatabase(TEST_DB, 1).apply {
            execSQL("INSERT INTO patients (name, age, diagnosis) VALUES ('Ali', 30, 'Flu')")
            close()
        }

        val db = helper.runMigrationsAndValidate(TEST_DB, 2, true, MIGRATION_1_2)
        // Verify data preserved
    }
}
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `addMigrations` | migrations را register کنید |
| `fallbackToDestructiveMigration` در production | فقط برای development |
| forget `version` increment | version را افزایش دهید |
| forget `exportSchema` | برای testing مفید است |
| migration بدون test | `MigrationTestHelper` استفاده کنید |

---

## جمع‌بندی

در این جلسه `Migration`، `addMigrations`، `fallbackToDestructiveMigration` و schema export را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-114-datastore/` — DataStore
