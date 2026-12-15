# جلسه ۱۱۶ — Paging 3

## اهداف یادگیری

- Paging 3 را راه‌اندازی کنید — `Pager`، `PagingConfig`، `PagingSource`.
- Room با `PagingSource` برای local paging.
- `PagingData` و `cachedIn`.
- `collectAsLazyPagingItems` برای Compose.
- RemoteMediator برای network+local.
- `itemKey` برای stable keys.

## پیش‌نیازها

- جلسهٔ ۱۱۵ کامل شده باشد.
- Room و LazyColumn را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
paging-runtime = { group = "androidx.paging", name = "paging-runtime-ktx", version = "3.3.2" }
paging-compose = { group = "androidx.paging", name = "paging-compose", version = "3.3.2" }
```

---

## بخش ۲ — DAO با PagingSource

```kotlin
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY id")
    fun getPatients(): PagingSource<Int, PatientEntity>
}
```

Room به‌طور خودکار `PagingSource` را پیاده می‌کند.

---

## بخش ۳ — Pager

```kotlin
fun getPatients(): Flow<PagingData<PatientEntity>> {
    return Pager(
        config = PagingConfig(
            pageSize = 20,
            enablePlaceholders = false
        ),
        pagingSourceFactory = { dao.getPatients() }
    ).flow
}
```

| PagingConfig | توضیح |
|---|---|
| `pageSize` | تعداد items در هر page |
| `prefetchDistance` | فاصله برای prefetch |
| `enablePlaceholders` | placeholder برای loading |
| `initialLoadSize` | اندازه initial load |

---

## بخش ۴ — ViewModel

```kotlin
class PatientsViewModel(application: Application) : ViewModel() {
    private val repository = PatientRepository(dao)
    val patients = repository.getPatients().cachedIn(viewModelScope)
}
```

`cachedIn` flow را در ViewModel scope cache می‌کند.

---

## بخش ۵ — Compose UI

```kotlin
@Composable
fun PatientsScreen(viewModel: PatientsViewModel) {
    val patients = viewModel.patients.collectAsLazyPagingItems()

    LazyColumn {
        items(
            count = patients.itemCount,
            key = patients.itemKey { it.id }
        ) { index ->
            patients[index]?.let { patient ->
                PatientCard(patient)
            }
        }
    }
}
```

---

## بخش ۶ — RemoteMediator (Network + Local)

```kotlin
class PatientRemoteMediator(
    private val api: PatientApi,
    private val db: ClinicDatabase
) : RemoteMediator<Int, PatientEntity>() {
    override suspend fun load(
        loadType: LoadType,
        state: PagingState<Int, PatientEntity>
    ): MediatorResult {
        // Fetch from network, save to Room
        return MediatorResult.Success(endOfPaginationReached = false)
    }
}
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `PagingSource` در DAO | `@Query` با `PagingSource` return |
| forget `cachedIn` | برای ViewModel لازم است |
| `LazyColumn` با `items(list)` | `collectAsLazyPagingItems` استفاده کنید |
| forget `itemKey` | برای stable keys |
| pageSize خیلی بزرگ | 20-50 مناسب است |

---

## جمع‌بندی

در این جلسه Paging 3، `Pager`، `PagingSource`، `PagingData` و Compose integration را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-117-offline-notes-project/` — پروژه یادداشت آفلاین
