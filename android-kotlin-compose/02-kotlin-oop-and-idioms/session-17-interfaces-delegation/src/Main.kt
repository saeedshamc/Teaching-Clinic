// Interface با default method
interface Greeter {
    fun greet(): String
    fun farewell() = "Goodbye"
}

class EnglishGreeter : Greeter {
    override fun greet() = "Hello"
}

class PersianGreeter : Greeter {
    override fun greet() = "سلام"
    override fun farewell() = "خداحافظ"
}

// چند interface
interface Flyable { fun fly() = println("Flying") }
interface Swimmable { fun swim() = println("Swimming") }
class Duck : Flyable, Swimmable

// Abstract class
abstract class Animal {
    abstract fun sound(): String
    open fun describe() = "I am an animal"
}
class Dog : Animal() {
    override fun sound() = "Woof"
    override fun describe() = "I am a dog"
}

// Delegation
interface Repository {
    fun find(id: Int): String?
    fun save(item: String)
    fun delete(id: Int)
}
class DatabaseRepository : Repository {
    override fun find(id: Int) = "Found $id"
    override fun save(item: String) = println("Saved: $item")
    override fun delete(id: Int) = println("Deleted $id")
}

class LoggingRepository(private val repo: Repository) : Repository by repo {
    override fun save(item: String) {
        println(">> Saving: $item")
        repo.save(item)
    }
}

// Property delegation به interface
interface NameProvider { val name: String }
class Employee(override val name: String, val id: Int) : NameProvider

fun main() {
    val eg = EnglishGreeter()
    val pg = PersianGreeter()
    println("${eg.greet()} / ${eg.farewell()}")
    println("${pg.greet()} / ${pg.farewell()}")

    Duck().fly(); Duck().swim()

    println(Dog().sound()); println(Dog().describe())

    val repo = DatabaseRepository()
    val logging = LoggingRepository(repo)
    logging.save("data")
    println(logging.find(1))
    logging.delete(2)

    val emp = Employee("Saeed", 100)
    println("Employee: ${emp.name}")
}
