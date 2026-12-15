fun main() {
    // List
    val numbers = listOf(1, 2, 3, 4, 5)
    val mutable = mutableListOf(1, 2, 3)
    mutable.add(4)
    mutable.add(0, 0)
    mutable.remove(2)
    println("List: $numbers, Mutable: $mutable")
    println("First: ${numbers.first()}, Last: ${numbers.last()}, Size: ${numbers.size}")

    // Set
    val set = setOf(1, 2, 2, 3, 3)
    val mutableSet = mutableSetOf(1, 2)
    mutableSet.add(3)
    mutableSet.add(2)  // تکرار نمی‌شود
    println("Set: $set, MutableSet: $mutableSet")

    // Map
    val map = mapOf("name" to "Saeed", "age" to 30)
    val mutableMap = mutableMapOf<String, Int>()
    mutableMap["x"] = 1
    mutableMap["y"] = 2
    println("Map: $map, MutableMap: $mutableMap")
    println("name: ${map["name"]}, missing: ${map["missing"]}")
    println("Keys: ${map.keys}, Values: ${map.values}")

    // Pair/Triple
    val pair = Pair("key", "value")
    val triple = Triple(1, "one", true)
    val (k, v) = pair
    println("Pair: $k=$v, Triple: ${triple.first}, ${triple.second}, ${triple.third}")

    // توابع پرکاربرد
    val nums = listOf(1, 2, 3, 4, 5)
    println("map*2: ${nums.map { it * 2 }}")
    println("filter even: ${nums.filter { it % 2 == 0 }}")
    println("sum: ${nums.sum()}")
    println("any>4: ${nums.any { it > 4 }}")
    println("all>0: ${nums.all { it > 0 }}")
    println("count even: ${nums.count { it % 2 == 0 }}")
    println("sorted desc: ${nums.sortedDescending()}")
    println("take 3: ${nums.take(3)}")
    println("drop 2: ${nums.drop(2)}")
    println("first >3: ${nums.firstOrNull { it > 3 }}")

    // تبدیل
    println("toSet: ${listOf(1,2,2,3).toSet()}")
    println("toMap: ${listOf("a" to 1, "b" to 2).toMap()}")
}
