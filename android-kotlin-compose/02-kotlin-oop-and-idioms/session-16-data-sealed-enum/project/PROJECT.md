# پروژه جلسه ۱۶ — سیستم وضعیت سفارش

## هدف

مدل‌سازی وضعیت سفارش با sealed class و data class.

## مراحل

1. `data class Order(val id: Int, val items: List<String>, val total: Double)`
2. `sealed class OrderStatus` با `Pending`, `Processing`, `Shipped(val tracking)`, `Delivered`, `Cancelled(reason)`
3. `sealed interface ApiResponse<T>` با `Success(data)`, `Error(message)`
4. تابع `processOrder` که وضعیت را با when مدیریت کند.

## معیار موفقیت

همهٔ حالت‌ها با when بدون else پوشش داده شوند.
