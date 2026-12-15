import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    // Stage 1: Producer
    val rawData = produce {
        for (i in 1..10) {
            send(i)
            delay(100)
        }
    }

    // Stage 2: Processor
    val processed = produce {
        for (value in rawData) {
            send(value * 2)
            delay(50)
        }
    }

    // Stage 3: Consumer
    println("=== Pipeline Results ===")
    var sum = 0
    for (value in processed) {
        println("Processed: $value")
        sum += value
    }
    println("Sum: $sum")

    // Fan-out example
    println("\n=== Fan-out ===")
    val numbers = produce {
        for (i in 1..6) send(i)
    }
    val workers = (1..2).map { id ->
        launch {
            for (v in numbers) {
                println("Worker $id: $v")
            }
        }
    }
    workers.forEach { it.join() }
}
