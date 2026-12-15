data class User(var name: String = "", var age: Int = 0)

fun main() {
    // let — null safety + transform
    val name: String? = "Saeed"
    val length = name?.let { it.length }
    println("Length: $length")

    val nullName: String? = null
    val result = nullName?.let { it.length } ?: -1
    println("Null length: $result")

    // run — this + lambda result
    val area = Rectangle(5, 10).run {
        width * height
    }
    println("Area: $area")

    // apply — this + receiver return
    val person = User().apply {
        name = "Saeed"
        age = 30
    }
    println("Person: ${person.name}, ${person.age}")

    // also — it + receiver return
    val list = mutableListOf(1, 2, 3).also {
        println("Created list with ${it.size} items")
        it.add(4)
    }
    println("List: $list")

    // with — this + lambda result
    val message = with(person) {
        "$name is $age years old"
    }
    println(message)

    // ترکیب
    val user = User().apply {
        name = "Ali"
        age = 25
    }.let {
        println("Created: ${it.name}")
    }

    val sb = StringBuilder().apply {
        append("Hello")
        append(" ")
        append("World")
    }.also {
        println("Built: $it")
    }.toString()
    println(sb)
}

data class Rectangle(val width: Int, val height: Int)
