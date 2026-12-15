# جلسه ۱۰۹ — Offline-First Network

## اهداف یادگیری

- Offline-first strategy را بفهمید — local data first، network sync.
- Local data store با Flow.
- Repository با dual data sources.
- Sync strategy — refresh، pull-to-refresh، background sync.
- Conflict resolution concepts.

## پیش‌نیازها

- جلسهٔ ۱۰۸ کامل شده باشد.
- Flow و StateFlow را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Offline-First Strategy

```
User asks for data
    ↓
1. Emit local data immediately (cached)
    ↓
2. Fetch from network in background
    ↓
3. Update local store with fresh data
    ↓
4. UI automatically updates via Flow
```

---

## بخش ۲ — Local Data Store

```kotlin
class LocalPostStore {
    private val posts = mutableMapOf<Int, Post>()
    private val _postsFlow = MutableStateFlow<List<Post>>(emptyList())
    val postsFlow: StateFlow<List<Post>> = _postsFlow.asStateFlow()

    fun getAll(): List<Post> = posts.values.toList()
    fun insertAll(newPosts: List<Post>) {
        posts.clear()
        newPosts.forEach { posts[it.id] = it }
        _postsFlow.value = posts.values.toList()
    }
    fun isEmpty() = posts.isEmpty()
}
```

---

## بخش ۳ — Repository with Dual Sources

```kotlin
class OfflineFirstRepository(
    private val localStore: LocalPostStore,
    private val remoteSource: RemotePostSource
) {
    val postsFlow: StateFlow<List<Post>> = localStore.postsFlow

    suspend fun refreshPosts() {
        try {
            val remotePosts = remoteSource.fetchPosts()
            localStore.insertAll(remotePosts)
        } catch (e: Exception) {
            // Keep showing local data
        }
    }

    suspend fun getPosts(): List<Post> {
        return try {
            val posts = remoteSource.fetchPosts()
            localStore.insertAll(posts)
            posts
        } catch (e: Exception) {
            localStore.getAll()
        }
    }
}
```

---

## بخش ۴ — ViewModel

```kotlin
class OfflineViewModel : ViewModel() {
    private val repository = OfflineFirstRepository(localStore, remoteSource)
    private val _uiState = MutableStateFlow(OfflineUiState())
    val uiState: StateFlow<OfflineUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.postsFlow.collect { posts ->
                _uiState.value = _uiState.value.copy(
                    posts = posts,
                    hasLocalData = posts.isNotEmpty()
                )
            }
        }
        refresh()
    }

    fun refresh() {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isSyncing = true)
            repository.refreshPosts()
            _uiState.value = _uiState.value.copy(isSyncing = false)
        }
    }
}
```

---

## بخش ۵ — Sync Strategies

| Strategy | توضیح |
|---|---|
| Pull-to-refresh | User-initiated sync |
| Periodic sync | WorkManager every X minutes |
| On app start | Sync when app launches |
| On network restore | Sync when connection returns |
| Push notifications | Sync when server notifies |

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| network first always | local first، network background |
| forget local store | همیشه local cache داشته باشید |
| block UI for sync | sync در background |
| forget error handling | sync failure را gracefully handle کنید |
| no conflict resolution | برای concurrent edits لازم است |

---

## جمع‌بندی

در این جلسه offline-first strategy، local store با Flow و dual-source repository را یاد گرفتید.

**جلسهٔ بعد:** `15-networking/session-110-api-project/` — پروژه API
