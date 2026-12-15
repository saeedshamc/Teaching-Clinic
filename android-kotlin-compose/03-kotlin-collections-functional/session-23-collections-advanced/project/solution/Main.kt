data class Sale(val product: String, val amount: Double, val date: String)

fun main() {
    val sales = listOf(
        Sale("Laptop", 1000.0, "2025-01-01"),
        Sale("Phone", 500.0, "2025-01-01"),
        Sale("Laptop", 1000.0, "2025-01-02"),
        Sale("Mouse", 25.0, "2025-01-02"),
        Sale("Phone", 500.0, "2025-01-03"),
        Sale("Keyboard", 75.0, "2025-01-03")
    )

    // فروش هر محصول
    val byProduct = sales.groupBy { it.product }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
    println("=== Sales by Product ===")
    byProduct.forEach { (product, total) -> println("%-10s: \$%.2f".format(product, total)) }

    // پرفروش‌ترین
    val topProduct = byProduct.maxByOrNull { it.value }
    println("\nTop product: ${topProduct?.key} (\$${"%.2f".format(topProduct?.value ?: 0.0)})")

    // فروش روزانه
    val byDate = sales.groupBy { it.date }
        .mapValues { (_, list) -> list.sumOf { it.amount } }
    println("\n=== Sales by Date ===")
    byDate.forEach { (date, total) -> println("$date: \$%.2f".format(total)) }

    // متوسط هر فروش
    val avgSale = sales.fold(0.0) { acc, s -> acc + s.amount } / sales.size
    println("\nAverage sale: \$%.2f".format(avgSale))

    // محصولات بالای ۵۰۰
    val (big, small) = sales.partition { it.amount > 100 }
    println("\nBig sales (>100): ${big.size}, Small: ${small.size}")
}
