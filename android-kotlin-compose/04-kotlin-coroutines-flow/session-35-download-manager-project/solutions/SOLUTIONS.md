# راه‌حل تمرین‌های جلسه ۳۵

## آسان

```kotlin
val manager = DownloadManager(scope)
manager.download(DownloadTask("1", "url", "file", 1000))
```

## متوسط

### ۴. cancel
```kotlin
manager.cancel("1")
```

### ۵. retry
retry در `downloadWithRetry` با exponential backoff است.

## سخت

### ۶. test
```kotlin
@Test
fun test() = runTest {
    val manager = DownloadManager(this)
    manager.download(task)
    advanceUntilIdle()
    // assert state
}
```

### ۷. multiple
```kotlin
val tasks = (1..5).map { DownloadTask("$it", "url$it", "file$it", 1000) }
manager.downloadAll(tasks)
```
