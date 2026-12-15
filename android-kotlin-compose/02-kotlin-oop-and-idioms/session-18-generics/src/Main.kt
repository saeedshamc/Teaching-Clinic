// Generic class
class Box<T>(val item: T) {
    fun get(): T = item
    fun <R> map(transform: (T) -> R): Box<R> = Box(transform(item))
}

// Generic function
fun <T> identity(item: T): T = item
fun <T> List<T>.second(): T = this[1]

// Bounded generic
fun <T : Number> doubleIt(x: T): Double = x.toDouble() * 2

// Multiple bounds
interface Named { val name: String }
interface Aged { val age: Int }
data class Person(override val name: String, override val age: Int) : Named, Aged

fun <T> printInfo(person: T) where T : Named, T : Aged {
    println("${person.name} is ${person.age}")
}

// Variance
interface Producer<out T> { fun produce(): T }
class StringProducer : Producer<String> { override fun produce() = "Hello" }

interface Consumer<in T> { fun consume(item: T) }
class AnyConsumer : Consumer<Any> { override fun consume(item: Any) = println("Consumed: $item") }

// Star projection
fun printSize(list: List<*>) = println("Size: ${list.size}")

// reified
inline fun <reified T> Any?.isInstanceOf(): Boolean = this is T

fun main() {
    val intBox = Box(42)
    val strBox = Box("hello")
    val doubleBox = intBox.map { it * 2.0 }
    println("Box: ${intBox.get()}, ${strBox.get()}, ${doubleBox.get()}")

    println(identity("hello"))
    println(identity(42))
    println(listOf(1, 2, 3).second())

    println("doubleIt(5): ${doubleIt(5)}")
    println("doubleIt(3.14): ${doubleIt(3.14)}")

    val person = Person("Saeed", 30)
    printInfo(person)

    val producer: Producer<Any> = StringProducer()
    println("Produced: ${producer.produce()}")

    val consumer: Consumer<String> = AnyConsumer()
    consumer.consume("test")

    printSize(listOf(1, 2, 3))
    printSize(listOf("a", "b"))

    val x: Any = "hello"
    println("isInstanceOf<String>: ${x.isInstanceOf<String>()}")
    println("isInstanceOf<Int>: ${x.isInstanceOf<Int>()}")
}
