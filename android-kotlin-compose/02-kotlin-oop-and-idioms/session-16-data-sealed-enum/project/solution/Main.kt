data class Order(val id: Int, val items: List<String>, val total: Double)

sealed class OrderStatus {
    object Pending : OrderStatus()
    object Processing : OrderStatus()
    data class Shipped(val tracking: String) : OrderStatus()
    object Delivered : OrderStatus()
    data class Cancelled(val reason: String) : OrderStatus()
}

sealed interface ApiResponse<out T> {
    data class Success<T>(val data: T) : ApiResponse<T>()
    data class Error(val message: String) : ApiResponse<Nothing>()
}

fun processOrder(order: Order): OrderStatus {
    return when {
        order.items.isEmpty() -> OrderStatus.Cancelled("Empty order")
        order.total <= 0 -> OrderStatus.Cancelled("Invalid total")
        else -> OrderStatus.Processing
    }
}

fun handleResponse(response: ApiResponse<Order>) {
    when (response) {
        is ApiResponse.Success -> println("Order ${response.data.id} processed")
        is ApiResponse.Error -> println("Error: ${response.message}")
    }
}

fun main() {
    val order = Order(1, listOf("Book", "Pen"), 25.0)
    val status = processOrder(order)
    println("Status: $status")

    when (status) {
        is OrderStatus.Pending -> println("Waiting...")
        is OrderStatus.Processing -> println("Processing...")
        is OrderStatus.Shipped -> println("Shipped: ${status.tracking}")
        is OrderStatus.Delivered -> println("Delivered")
        is OrderStatus.Cancelled -> println("Cancelled: ${status.reason}")
    }

    handleResponse(ApiResponse.Success(order))
    handleResponse(ApiResponse.Error("Server down"))
}
