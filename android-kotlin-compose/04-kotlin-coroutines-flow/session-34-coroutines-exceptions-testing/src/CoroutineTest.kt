import kotlinx.coroutines.test.*
import kotlin.test.Test
import kotlin.test.assertEquals

class CoroutineTest {

    @Test
    fun testSimpleCoroutine() = runTest {
        val result = riskyOperation()
        assertEquals("Success", result)
    }

    @Test
    fun testDelay() = runTest {
        var executed = false
        val job = launch {
            delay(1000)
            executed = true
        }
        // virtual time — delay رد می‌شود
        advanceUntilIdle()
        assertEquals(true, executed)
    }

    @Test
    fun testAsync() = runTest {
        val deferred = async { riskyOperation() }
        val result = deferred.await()
        assertEquals("Success", result)
    }

    @Test
    fun testException() = runTest {
        try {
            riskyOperation(fail = true)
        } catch (e: Exception) {
            assertEquals("Operation failed", e.message)
        }
    }

    @Test
    fun testFlow() = runTest {
        val result = flowOf(1, 2, 3).toList()
        assertEquals(listOf(1, 2, 3), result)
    }
}
