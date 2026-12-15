# تمرین‌های جلسه ۱۶ — Data، Sealed و Enum

## آسان

1. **data class**: `data class Book(val title: String, val author: String, val pages: Int)` بسازید و destructuring کنید.
2. **enum**: `enum class Direction { NORTH, SOUTH, EAST, WEST }` بسازید.
3. **copy**: با `copy` یک User را تغییر دهید.

## متوسط

4. **enum با property**: `enum class Planet(val mass: Double)` با چند سیاره.
5. **sealed**: `sealed class PaymentResult` با Success/Error/Pending بسازید.

## سخت

6. **sealed interface**: `UiState<T>` با Loading/Success/Error برای UI بسازید.
7. **when exhaustive**: تابعی بنویسید که روی sealed بدون else کار کند.
