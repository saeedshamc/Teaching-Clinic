import kotlin.properties.Delegates

class Rectangle(val width: Int, val height: Int) {
    constructor(side: Int) : this(side, side)
    constructor() : this(0, 0)
    fun area() = width * height
}

class Service {
    lateinit var client: String
    fun isReady() = ::client.isInitialized
    fun connect() { client = "Connected" }
}

class Config {
    val data: String by lazy {
        println("Loading data...")
        "Loaded data"
    }
}

class User {
    var name: String by Delegates.observable("Guest") { prop, old, new ->
        println("Name changed: $old -> $new")
    }
}

class Account {
    var balance: Double by Delegates.vetoable(0.0) { prop, old, new ->
        println("Balance: $old -> $new")
        new >= 0
    }
}

class MapUser(private val map: Map<String, Any?>) {
    val name: String by map
    val age: Int by map
}

class Constants {
    companion object { const val MAX = 100 }
    private var _count = 0
    val count: Int get() = _count
    fun inc() { _count++ }
}

fun main() {
    println("Rectangle(5, 10): area=${Rectangle(5, 10).area()}")
    println("Rectangle(7): area=${Rectangle(7).area()}")
    println("Rectangle(): area=${Rectangle().area()}")

    val svc = Service()
    println("Before connect: ${svc.isReady()}")
    svc.connect()
    println("After connect: ${svc.isReady()}, client=${svc.client}")

    val cfg = Config()
    println(cfg.data)
    println(cfg.data)  // cached

    val u = User()
    u.name = "Saeed"
    u.name = "Ali"

    val acc = Account()
    acc.balance = 100.0
    acc.balance = -50.0  // vetoed
    println("Final balance: ${acc.balance}")

    val mu = MapUser(mapOf("name" to "Sara", "age" to 25))
    println("MapUser: ${mu.name}, ${mu.age}")

    val c = Constants()
    c.inc(); c.inc()
    println("Count: ${c.count}, MAX: ${Constants.MAX}")
}
