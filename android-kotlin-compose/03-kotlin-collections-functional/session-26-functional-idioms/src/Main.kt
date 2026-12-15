data class Order(val id: Int, val customer: String, val amount: Double, val status: String)

data class Stats(val total: Double, val count: Int, val max: Double)

fun main() {
    val orders = listOf(
        Order(1, "Ali", 100.0, "completed"),
        Order(2, "Sara", 250.0, "pending"),
        Order(3, "Reza", 75.0, "completed"),
        Order(4, "Maryam", 500.0, "completed")
    )

    // Transform → Filter → Aggregate
    val totalCompleted = orders
        .filter { it.status == "completed" }
        .sumOf { it.amount }
    println("Total completed: $totalCompleted")

    // onEach for side effect
    val result = orders
        .filter { it.amount > 50 }
        .onEach { println("Processing order ${it.id}") }
        .map { it.amount * 1.1 }
        .sum()
    println("With tax: $result")

    // fold for complex aggregation
    val stats = orders.fold(Stats(0.0, 0, 0.0)) { acc, order ->
        Stats(acc.total + order.amount, acc.count + 1, maxOf(acc.max, order.amount))
    }
    println("Stats: total=${stats.total}, count=${stats.count}, max=${stats.max}")

    // groupingBy
    val salesByCustomer = orders
        .groupBy { it.customer }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
    println("Sales by customer: $salesByCustomer")

    // associate
    val byId = orders.associateBy { it.id }
    println("Order 2: ${byId[2]}")

    // validate then transform
    val validOrders = orders
        .filter { it.amount > 0 && it.customer.isNotBlank() }
        .map { it.copy(status = "validated") }
    println("Valid orders: ${validOrders.size}")

    // find and transform
    val highestOrder = orders.maxByOrNull { it.amount }
    val result2 = highestOrder?.let { "Highest: ${it.customer} with \$${it.amount}" }
    println(result2)

    // chain with scope functions
    val report = orders
        .groupBy { it.status }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
        .also { println("Status report: $it") }
        .toList()
}
