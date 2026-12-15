data class User(val name: String, val age: Int, val email: String)

class UserBuilder {
    private var name = ""
    private var age = 0
    private var email = ""

    fun name(value: String) = apply { name = value }
    fun age(value: Int) = apply { age = value }
    fun email(value: String) = apply { email = value }

    fun build(): User {
        require(name.isNotBlank()) { "Name required" }
        require(age in 0..150) { "Invalid age" }
        require(email.contains("@")) { "Invalid email" }
        return User(name, age, email)
    }
}

fun main() {
    val user = UserBuilder()
        .apply {
            name("Saeed")
            age(30)
            email("saeed@example.com")
        }
        .also { println("Building user: ${it.build().name}") }
        .let { it.build() }

    println("User: ${user.name}, ${user.age}, ${user.email}")

    // with برای validation
    with(user) {
        println("Name length: ${name.length}")
        println("Email domain: ${email.substringAfter('@')}")
    }
}
