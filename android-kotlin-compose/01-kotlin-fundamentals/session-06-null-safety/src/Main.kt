fun main() {
    // Nullable types
    val name: String? = null
    val name2: String? = "Ali"
    val nonNull: String = "Saeed"  // نمی‌تواند null باشد

    // Safe call
    val length = name?.length
    val length2 = name2?.length
    println("length (null): $length")   // null
    println("length2: $length2")        // 3

    // Elvis operator
    val displayName = name ?: "Unknown"
    val displayName2 = name2 ?: "Unknown"
    println("displayName: $displayName")   // Unknown
    println("displayName2: $displayName2") // Ali

    // Not-null assertion (با احتیاط)
    val safeLength = name2!!.length   // 3 — چون می‌دانیم null نیست
    println("safeLength: $safeLength")

    // Safe cast
    val obj: Any = "hello"
    val str = obj as? String
    val str2 = obj as? Int
    println("str: $str, str2: $str2")  // hello, null

    // Type check
    if (obj is String) {
        println("It is a String of length ${obj.length}")
    }

    // let برای null
    name?.let {
        println("This won't print")
    }
    name2?.let {
        println("Hello $it, length: ${it.length}")
    }

    // ترکیب
    val city: String? = null
    val length3 = city?.length ?: -1
    println("city length: $length3")  // -1
}
