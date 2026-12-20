# جلسهٔ ۱۷۹ — پروژهٔ نهایی ۱: اپ آفلاین‌محور کلینیک

## اهداف یادگیری
- ترکیب Room، DataStore، WorkManager و Compose در یک اپ واقعی
- الگوی offline-first: UI ← Room Flow، write محلی + sync deferred
- KSP برای Room annotation processing
- معماری MVVM با stateIn/collectAsState

## پیش‌نیازها
- همهٔ فازهای قبلی — این capstone است
- Room (۱۱۱-۱۱۳)، DataStore (۱۱۴)، WorkManager (۱۱۸)، architecture (۹۲-۹۹)

## مدت پیشنهادی: ۱۸۰ دقیقه

## معماری

```text
UI (Compose)
  ↓ collectAsState
ViewModel (stateIn)
  ↓
Repository (offline-first)
  ↓ write → Room → Flow → UI
  ↓ schedule → WorkManager → SyncWorker
Room DB (source of truth)
```

## اجزای کلیدی

**۱. Entity + DAO + Database (KSP):**
```kotlin
@Entity(tableName = "patients")
data class Patient(@PrimaryKey(autoGenerate = true) val id: Int = 0, ...)

@Dao interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY name")
    fun observeAll(): Flow<List<Patient>>   // ← reactive
    @Insert suspend fun upsert(patient: Patient)
}
```

**۲. Repository:**
```kotlin
class PatientRepository(context: Context) {
    private val dao = ClinicDatabase.get(context).patientDao()
    val patients: Flow<List<Patient>> = dao.observeAll()
    suspend fun add(name: String, phone: String) =
        dao.upsert(Patient(name = name, phone = phone))
}
```

**۳. ViewModel:**
```kotlin
class PatientViewModel(app: Application) : AndroidViewModel(app) {
    private val repo = PatientRepository(app)
    val patients = repo.patients.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())
    fun add(name: String, phone: String) {
        viewModelScope.launch { repo.add(name, phone); scheduleSync() }
    }
}
```

**۴. WorkManager:**
```kotlin
val request = OneTimeWorkRequestBuilder<SyncWorker>()
    .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
    .build()
WorkManager.getInstance(context).enqueue(request)
```

## چرا Offline-First؟

- اپ بدون اینترنت هم کار می‌کند — داده در Room است
- write سریع (فقط DB محلی)
- sync در پس‌زمینه وقتی شبکه برگشت
- UI هرگز loading spinner طولانی نمی‌بیند چون Flow instant emit می‌کند

## چک‌لیست

- [x] Room entity/DAO/Database با KSP
- [x] Flow در DAO → stateIn در ViewModel
- [x] Compose UI با collectAsState
- [x] WorkManager برای sync با network constraint
- [x] `assembleDebug` موفق (تأییدشده)

## گسترش‌های پیشنهادی

- DataStore برای user preferences (theme، language)
- Paging 3 برای لیست بزرگ
- remote API واقعی (Retrofit) برای sync
- CI با `testDebugUnitTest` + `lint`

**جلسهٔ بعدی:** session-180 — اپ Real-time با Firebase
