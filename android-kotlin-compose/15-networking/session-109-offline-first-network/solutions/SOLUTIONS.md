# راه‌حل تمرین‌های جلسه ۱۰۹

## آسان

```kotlin
class LocalPostStore {
    private val posts = mutableMapOf<Int, Post>()
    private val _postsFlow = MutableStateFlow<List<Post>>(emptyList())
    val postsFlow: StateFlow<List<Post>> = _postsFlow.asStateFlow()

    fun insertAll(newPosts: List<Post>) {
        posts.clear()
        newPosts.forEach { posts[it.id] = it }
        _postsFlow.value = posts.values.toList()
    }
}
```

## متوسط

```kotlin
class OfflineFirstRepository(
    private val localStore: LocalPostStore,
    private val remoteSource: RemotePostSource
) {
    val postsFlow = localStore.postsFlow

    suspend fun refreshPosts() {
        try {
            val remotePosts = remoteSource.fetchPosts()
            localStore.insertAll(remotePosts)
        } catch (e: Exception) {
            // Keep local data
        }
    }
}
```

## سخت

```kotlin
suspend fun syncWithConflictResolution() {
    val local = localStore.getAll()
    val remote = remoteSource.fetchPosts()
    val merged = mergePosts(local, remote) { local, remote ->
        // Custom merge logic
        if (local.id == remote.id) remote else local
    }
    localStore.insertAll(merged)
}
```
