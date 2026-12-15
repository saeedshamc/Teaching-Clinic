// کلاس با constructor
class Person(val name: String, var age: Int) {
    fun greet() = println("Hello, I'm $name, $age years old")

    val isAdult: Boolean
        get() = age >= 18
}

// property با custom setter
class BankAccount(val owner: String) {
    var balance: Double = 0.0
        set(value) {
            if (value < 0) throw IllegalArgumentException("Balance cannot be negative")
            field = value
        }

    fun deposit(amount: Double) { balance += amount }
    fun withdraw(amount: Double) {
        require(balance >= amount) { "Insufficient funds" }
        balance -= amount
    }
}

// init block
class Config(val name: String, timeout: Int) {
    var timeout: Int = timeout
    init {
        require(timeout > 0) { "Timeout must be positive" }
    }
}

// object singleton
object AppConstants {
    const val APP_NAME = "MyApp"
    const val VERSION = "1.0"
}

// companion object
class User(val name: String) {
    companion object {
        const val MAX_AGE = 150
        fun anonymous() = User("Anonymous")
    }
}

// nested و inner
class Outer {
    val x = 10
    class Nested { fun foo() = "Nested" }
    inner class Inner { fun bar() = "Inner sees x=$x" }
}

fun main() {
    val p = Person("Saeed", 30)
    p.greet()
    println("Adult: ${p.isAdult}")

    val acc = BankAccount("Saeed")
    acc.deposit(1000.0)
    acc.withdraw(200.0)
    println("Balance: ${acc.balance}")

    val cfg = Config("prod", 30)
    println("Config: ${cfg.name}, timeout=${cfg.timeout}")

    println("App: ${AppConstants.APP_NAME} v${AppConstants.VERSION}")

    val u = User.anonymous()
    println("User: ${u.name}, MaxAge: ${User.MAX_AGE}")

    val n = Outer.Nested()
    val i = Outer().Inner()
    println(n.foo())
    println(i.bar())
}
