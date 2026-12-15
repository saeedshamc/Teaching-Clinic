data class Sale(val product: String, val amount: Double, val region: String, val date: String)

fun main() {
    val sales = listOf(
        Sale("Laptop", 1000.0, "Tehran", "2025-01-01"),
        Sale("Phone", 500.0, "Tehran", "2025-01-01"),
        Sale("Laptop", 1000.0, "Isfahan", "2025-01-02"),
        Sale("Mouse", 25.0, "Tehran", "2025-01-02"),
        Sale("Phone", 500.0, "Isfahan", "2025-01-03"),
        Sale("Keyboard", 75.0, "Tehran", "2025-01-03")
    )

    // فروش هر منطقه
    val byRegion = sales.groupBy { it.region }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
    println("=== Sales by Region ===")
    byRegion.forEach { (region, total) -> println("%-10s: \$%.2f".format(region, total)) }

    // پرفروش‌ترین محصول
    val byProduct = sales.groupBy { it.product }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
    val topProduct = byProduct.maxByOrNull { it.value }
    println("\nTop product: ${topProduct?.key} (\$${"%.2f".format(topProduct?.value ?: 0.0)})")

    // روند روزانه با sequence
    val dailyTrend = sales.asSequence()
        .groupBy { it.date }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
        .toList()
        .sortedBy { it.first }
    println("\n=== Daily Trend ===")
    dailyTrend.forEach { (date, total) -> println("$date: \$%.2f".format(total)) }

    // آمار با fold
    val stats = sales.fold(Triple(0.0, 0, 0.0)) { acc, s ->
        Triple(acc.first + s.amount, acc.second + 1, maxOf(acc.third, s.amount))
    }
    println("\nTotal: \$${"%.2f".format(stats.first)}, Count: ${stats.second}, Max: \$${"%.2f".format(stats.third)}")

    // محصولات بالای ۱۰۰
    val (big, small) = sales.partition { it.amount > 100 }
    println("Big sales: ${big.size}, Small: ${small.size}")
}
