# جلسه ۲۶ — Idiomهای تابعی

## اهداف یادگیری

- Idiomهای رایج Kotlin collections را بشناسید.
- `map`/`filter`/`fold`/`reduce` را در عمل ببینید.
- `onEach`, `also`, `apply` در زنجیره‌ها.
- الگوهای transform → filter → aggregate.
- Immutability و pure functions.

## پیش‌نیازها

- جلسهٔ ۲۵ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — الگوی اصلی: Transform → Filter → Aggregate

```kotlin
data class Order(val id: Int, val customer: String, val amount: Double, val status: String)

val orders = listOf(
    Order(1, "Ali", 100.0, "completed"),
    Order(2, "Sara", 250.0, "pending"),
    Order(3, "Reza", 75.0, "completed"),
    Order(4, "Maryam", 500.0, "completed")
)

// مجموع سفارش‌های completed
val totalCompleted = orders
    .filter { it.status == "completed" }
    .map { it.amount }
    .sum()

// یا با sumOf (بهتر)
val total = orders
    .filter { it.status == "completed" }
    .sumOf { it.amount }
```

---

## بخش ۲ — onEach برای Side Effect

```kotlin
val result = orders
    .filter { it.amount > 50 }
    .onEach { println("Processing order ${it.id}") }
    .map { it.amount * 1.1 }   // +۱۰٪ مالیات
    .sum()
```

`onEach` مثل `forEach` ولی sequence/list برمی‌گرداند — برای logging در زنجیره.

---

## بخش ۳ — fold برای Complex Aggregation

```kotlin
// آمار سفارش‌ها
data class Stats(val total: Double, val count: Int, val max: Double)

val stats = orders.fold(Stats(0.0, 0, 0.0)) { acc, order ->
    Stats(
        acc.total + order.amount,
        acc.count + 1,
        maxOf(acc.max, order.amount)
    )
}
println("Total: ${stats.total}, Count: ${stats.count}, Max: ${stats.max}")
```

---

## بخش ۴ — groupingBy برای Aggregation

```kotlin
// مجموع فروش هر مشتری
val salesByCustomer = orders
    .groupBy { it.customer }
    .mapValues { (_, list) -> list.sumOf { it.amount } }

// یا با groupingBy
val salesByCustomer2 = orders
    .groupingBy { it.customer }
    .fold(0.0) { acc, order -> acc + order.amount }
```

---

## بخش ۵ — associate برای Lookup

```kotlin
// Map از id به Order برای دسترسی سریع
val byId = orders.associateBy { it.id }
val order = byId[2]   // Order(2, "Sara", ...)

// Map از customer به لیست orders
val byCustomer = orders.groupBy { it.customer }
val saraOrders = byCustomer["Sara"]
```

---

## بخش ۶ — Immutability و Pure Functions

```kotlin
// Pure function — بدون side effect، خروجی فقط به ورودی بستگی دارد
fun calculateTax(amount: Double, rate: Double = 0.1): Double = amount * rate

// Immutable data
val orders = listOf(...)   // read-only
val updated = orders.map { it.copy(amount = it.amount * 1.1) }   // کپی جدید
```

---

## بخش ۷ — الگوهای رایج

### Validate then transform

```kotlin
val validOrders = orders
    .filter { it.amount > 0 && it.customer.isNotBlank() }
    .map { it.copy(status = "validated") }
```

### Find and transform

```kotlin
val highestOrder = orders.maxByOrNull { it.amount }
val result = highestOrder?.let { "Highest: ${it.customer} with \$${it.amount}" }
```

### Chain با scope functions

```kotlin
val report = orders
    .groupBy { it.status }
    .mapValues { (_, list) -> list.sumOf { it.amount } }
    .also { println("Report: $it") }
    .toList()
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| mutable list در functional chain | `map`/`filter` لیست جدید می‌سازند |
| side effect در lambda | `onEach` یا `forEach` برای side effect |
| nested loops برای aggregation | `groupBy` + `mapValues` |
| `sum` روی String | `sumOf` برای numeric |

---

## جمع‌بندی

در این جلسه idiomهای functional collections، aggregation، grouping و immutability را یاد گرفتید.

**جلسهٔ بعد:** `03-kotlin-collections-functional/session-27-data-processing-project/` — پروژه پردازش داده
