import kotlinx.coroutines.*
import kotlinx.coroutines.channels.*

fun main() = runBlocking {
    // basic channel
    println("=== Basic Channel ===")
    val channel = Channel<Int>()
    val producer = launch {
        for (i in 1..5) {
            channel.send(i)
            delay(100)
        }
        channel.close()
    }
    for (value in channel) {
        println("Received: $value")
    }
    producer.join()

    // produce builder
    println("\n=== Produce Builder ===")
    val produced = produce {
        for (i in 1..3) {
            send(i * 10)
        }
    }
    for (value in produced) {
        println("Produced: $value")
    }

    // capacity
    println("\n=== Capacity ===")
    val buffered = Channel<Int>(capacity = 3)
    val sender = launch {
        repeat(5) {
            buffered.send(it)
            println("Sent $it")
        }
        buffered.close()
    }
    delay(50)
    repeat(5) {
        println("Received: ${buffered.receive()}")
        delay(100)
    }
    sender.join()

    // fan-out
    println("\n=== Fan-out ===")
    val fanout = produce {
        for (i in 1..6) send(i)
    }
    val consumers = (1..2).map { id ->
        launch {
            for (value in fanout) {
                println("Consumer $id: $value")
            }
        }
    }
    consumers.forEach { it.join() }

    // actor
    println("\n=== Actor ===")
    sealed class Msg {
        object Inc : Msg()
        data class Get(val callback: (Int) -> Unit) : Msg()
    }
    val actor = actor<Msg> {
        var count = 0
        for (msg in channel) {
            when (msg) {
                is Msg.Inc -> count++
                is Msg.Get -> msg.callback(count)
            }
        }
    }
    repeat(5) { actor.send(Msg.Inc) }
    delay(100)
    actor.send(Msg.Get { println("Actor count: $it") })
    delay(100)
    actor.close()
}
