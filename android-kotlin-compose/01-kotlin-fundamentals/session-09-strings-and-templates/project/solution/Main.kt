fun main() {
    val people = listOf(
        "Saeed" to 30,
        "Ali" to 25,
        "Sara" to 28
    )
    val report = """
        === گزارش کاربران ===
        ${people.joinToString("\n") { "${it.first}: ${it.second} years old" }}
        ======================
        Total: ${people.size} people
    """.trimIndent()
    println(report)
}
