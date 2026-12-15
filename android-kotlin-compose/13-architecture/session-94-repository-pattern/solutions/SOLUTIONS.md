# راه‌حل تمرین‌های جلسه ۹۴

## آسان

```kotlin
class LocalDataSource {
    private val items = mutableListOf<Item>()
    fun getItems(): List<Item> = items.toList()
}

class RemoteDataSource {
    suspend fun fetchItems(): List<Item> = // API call
}
```

```kotlin
class Repository(
    private val local: LocalDataSource,
    private val remote: RemoteDataSource
) {
    private val _items = MutableStateFlow<List<Item>>(emptyList())
    val items: StateFlow<List<Item>> = _items.asStateFlow()
}
```

## متوسط

```kotlin
suspend fun loadItems() {
    try {
        val remoteItems = remote.fetchItems()
        _items.value = remoteItems
        local.cache(remoteItems)
    } catch (e: Exception) {
        _items.value = local.getItems()
    }
}
```

## سخت

```kotlin
class ViewModelFactory(private val repo: Repository) : ViewModelProvider.Factory {
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        return MyViewModel(repo) as T
    }
}
```
