fun displayName(name: String?): String = name ?: "Guest"

fun main() {
    val user1: String? = "Saeed"
    val user2: String? = null

    println("User1: ${displayName(user1)}")   // User1: Saeed
    println("User2: ${displayName(user2)}")   // User2: Guest

    val len1 = user1?.length ?: 0
    val len2 = user2?.length ?: 0
    println("Lengths: $len1, $len2")           // 5, 0
}
