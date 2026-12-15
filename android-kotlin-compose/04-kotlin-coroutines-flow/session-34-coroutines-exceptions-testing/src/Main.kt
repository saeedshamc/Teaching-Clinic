import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

suspend fun riskyOperation(fail: Boolean = false): String {
    delay(100)
    if (fail) throw RuntimeException("Operation failed")
    return "Success"
}

suspend fun independentTask(name: String): String {
    delay(200)
    println("$name completed")
    return "$name result"
}

fun main() = runBlocking {
    // try/catch in coroutine
    println("=== Try/Catch ===")
    val job1 = launch {
        try {
            riskyOperation(fail = true)
        } catch (e: Exception) {
            println("Caught: ${e.message}")
        }
    }
    job1.join()

    // async with exception
    println("\n=== Async Exception ===")
    val deferred = async {
        riskyOperation(fail = true)
    }
    try {
        deferred.await()
    } catch (e: Exception) {
        println("Await caught: ${e.message}")
    }

    // supervisorScope
    println("\n=== SupervisorScope ===")
    supervisorScope {
        launch {
            try {
                riskyOperation(fail = true)
            } catch (e: Exception) {
                println("Task1 caught: ${e.message}")
            }
        }
        launch { independentTask("Task2") }
        launch { independentTask("Task3") }
    }

    // CoroutineExceptionHandler
    println("\n=== ExceptionHandler ===")
    val handler = CoroutineExceptionHandler { _, exception ->
        println("Handler caught: ${exception.message}")
    }
    val scope = CoroutineScope(Dispatchers.Default + handler)
    scope.launch {
        throw RuntimeException("Uncaught in launch")
    }
    delay(500)
    scope.cancel()

    // flow with error
    println("\n=== Flow Error ===")
    flow {
        emit(1)
        emit(2)
        throw RuntimeException("Flow failed")
    }
        .catch { e ->
            println("Flow caught: ${e.message}")
            emit(-1)
        }
        .collect { println("Value: $it") }
}
