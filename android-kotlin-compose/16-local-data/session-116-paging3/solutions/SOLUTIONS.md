# راه‌حل تمرین‌های جلسه ۱۱۶

## آسان

```kotlin
@Dao
interface PatientDao {
    @Query("SELECT * FROM patients ORDER BY id")
    fun getPatients(): PagingSource<Int, PatientEntity>
}
```

## متوسط

```kotlin
fun getPatients(): Flow<PagingData<PatientEntity>> {
    return Pager(
        config = PagingConfig(pageSize = 20),
        pagingSourceFactory = { dao.getPatients() }
    ).flow
}
```

```kotlin
val patients = repository.getPatients().cachedIn(viewModelScope)
```

## سخت

```kotlin
@Composable
fun PatientsScreen(viewModel: PatientsViewModel) {
    val patients = viewModel.patients.collectAsLazyPagingItems()
    LazyColumn {
        items(count = patients.itemCount, key = patients.itemKey { it.id }) { index ->
            patients[index]?.let { PatientCard(it) }
        }
    }
}
```
