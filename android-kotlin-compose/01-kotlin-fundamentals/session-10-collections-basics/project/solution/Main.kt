fun main() {
    val inventory = mutableMapOf<String, Int>()
    inventory["Apple"] = 10
    inventory["Banana"] = 5
    inventory["Orange"] = 0
    inventory["Grape"] = 20

    // فروش
    inventory["Apple"] = inventory["Apple"]?.minus(3) ?: 0
    inventory["Banana"] = inventory["Banana"]?.minus(10) ?: 0

    println("=== Inventory Report ===")
    inventory.forEach { (item, qty) ->
        val status = if (qty <= 0) "OUT OF STOCK" else "OK"
        println("%-10s: %3d  [%s]".format(item, qty, status))
    }
    println("Total items: ${inventory.values.sum()}")
    println("Out of stock: ${inventory.filter { it.value <= 0 }.keys.joinToString()}")
}
