import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun simpleFlow(): Flow<Int> = flow {
    emit(1)
    emit(2)
    emit(3)
}

fun counterFlow(): Flow<Int> = flow {
    for (i in 1..5) {
        emit(i)
        delay(100)
    }
}

fun numbersFlow(): Flow<Int> = flow {
    emit(1); emit(2); emit(3); emit(4); emit(5)
}

fun errorFlow(): Flow<Int> = flow {
    emit(1)
    emit(2)
    throw RuntimeException("Flow error")
}

fun main() = runBlocking {
    // basic flow
    println("=== Simple Flow ===")
    simpleFlow().collect { println("Got: $it") }

    // cold flow demo
    println("\n=== Cold Flow ===")
    val cold = flow {
        println("Flow started")
        emit(1)
        emit(2)
    }
    println("Before collect")
    cold.collect { println("Value: $it") }

    // counter with delay
    println("\n=== Counter Flow ===")
    counterFlow().collect { println("Count: $it") }

    // operators
    println("\n=== Operators ===")
    numbersFlow()
        .map { it * 2 }
        .filter { it > 4 }
        .collect { println("Result: $it") }

    // flowOf and asFlow
    println("\n=== Builders ===")
    flowOf(10, 20, 30).collect { println("flowOf: $it") }
    listOf("a", "b", "c").asFlow().collect { println("asFlow: $it") }

    // exception handling
    println("\n=== Exception Handling ===")
    errorFlow()
        .catch { e ->
            println("Caught: ${e.message}")
            emit(-1)
        }
        .collect { println("Value: $it") }

    // flowOn for upstream dispatcher
    println("\n=== flowOn ===")
    flow {
        emit("Hello")
        emit("World")
    }
        .flowOn(Dispatchers.Default)   // upstream on Default
        .collect { println("On ${Thread.currentThread().name}: $it") }
}
