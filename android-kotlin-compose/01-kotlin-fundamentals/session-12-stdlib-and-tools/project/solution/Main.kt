class Config {
    var name = ""
    var version = "1.0"
    var debug = false
    val fullName by lazy { "$name v$version" }
}

fun main() {
    val config = Config().apply {
        name = "MyApp"
        version = "2.0"
        debug = true
    }.let {
        println("Config: ${it.fullName}, Debug: ${it.debug}")
    }
    println(config)
}
