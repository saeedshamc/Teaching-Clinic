# راه‌حل تمرین‌های جلسه ۱۱۳

## آسان

```kotlin
val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(database: SupportSQLiteDatabase) {
        database.execSQL("ALTER TABLE patients ADD COLUMN phone TEXT NOT NULL DEFAULT ''")
    }
}
```

```kotlin
@Database(entities = [PatientEntity::class], version = 2)
```

## متوسط

```kotlin
.addMigrations(MIGRATION_1_2, MIGRATION_2_3)
```

## سخت

```kotlin
// build.gradle.kts
ksp {
    arg("room.schemaLocation", "$projectDir/schemas")
}
```
