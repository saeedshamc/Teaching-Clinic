# راه‌حل تمرین‌های جلسه ۳۴

## آسان

```kotlin
launch { try { riskyOperation() } catch (e: Exception) { println(e.message) } }
val deferred = async { riskyOperation() }
try { deferred.await() } catch (e: Exception) { println(e.message) }
```

## متوسط

### ۴. handler
```kotlin
val handler = CoroutineExceptionHandler { _, e -> println("Caught: ${e.message}") }
val scope = CoroutineScope(Dispatchers.Default + handler)
scope.launch { throw Exception() }
```

### ۵. runTest
```kotlin
@Test
fun test() = runTest {
    val result = riskyOperation()
    assertEquals("Success", result)
}
```

## سخت

### ۶. virtual time
```kotlin
@Test
fun test() = runTest {
    var done = false
    launch { delay(1000); done = true }
    advanceUntilIdle()
    assertTrue(done)
}
```

### ۷. flow test
```kotlin
@Test
fun test() = runTest {
    val result = flowOf(1,2,3).toList()
    assertEquals(listOf(1,2,3), result)
}
```
