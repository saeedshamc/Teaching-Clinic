class Vehicle(val type: String, val wheels: Int, val maxSpeed: Int) {
    var speed: Int = 0
        set(value) {
            if (value > maxSpeed) throw IllegalArgumentException("Speed exceeds max $maxSpeed")
            if (value < 0) throw IllegalArgumentException("Speed cannot be negative")
            field = value
        }

    lateinit var engine: String

    constructor(type: String) : this(type, 4, 200)
    constructor() : this("Sedan", 4, 200)

    fun start() {
        check(::engine.isInitialized) { "Engine not set" }
        println("$type started with $engine")
    }

    fun accelerate(kmh: Int) {
        speed += kmh
        println("Speed: $speed km/h")
    }

    override fun toString() = "$type | $wheels wheels | max $maxSpeed km/h | speed $speed"
}

fun main() {
    val v1 = Vehicle("Truck", 6, 120)
    v1.engine = "V8 Diesel"
    v1.accelerate(80)
    v1.start()
    println(v1)

    val v2 = Vehicle("Motorcycle")
    v2.engine = "Inline-4"
    v2.accelerate(100)
    println(v2)

    val v3 = Vehicle()
    v3.engine = "V6"
    println(v3)

    try { v1.accelerate(100) } catch (e: IllegalArgumentException) { println("Error: ${e.message}") }
}
