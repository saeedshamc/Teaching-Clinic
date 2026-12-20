# راه‌حل تمرین‌های جلسهٔ ۱۷۹

## آسان
```kotlin
val dataStore = context.dataStore
val LAST_FILTER = stringPreferencesKey("last_filter")
// در ViewModel: dataStore.edit { it[LAST_FILTER] = query }
```
Badge: `pendingSync = patients.count { it.lastSyncAt == 0L }` → `Badge { Text("$pendingSync pending") }`

## متوسط
```kotlin
class SyncWorker(...) : CoroutineWorker(...) {
    override suspend fun doWork(): Result {
        val pending = dao.getUnsynced()
        api.syncPatients(pending.map { it.toDto() })
        dao.markSynced(System.currentTimeMillis())
        return Result.success()
    }
}
```
Paging: `@Query("SELECT * FROM patients") fun pagingSource(): PagingSource<Int, Patient>` + `Pager` در repository.

## سخت
Conflict: `version` field در entity + `updatedAt` — last-write-wins با timestamp، یا server-wins با remote fetch.
Room schema: `@Database(..., exportSchema = true)` + `ksp { arg("room.schemaLocation", "$projectDir/schemas") }`.
