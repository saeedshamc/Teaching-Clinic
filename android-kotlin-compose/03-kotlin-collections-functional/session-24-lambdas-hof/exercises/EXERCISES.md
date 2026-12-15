# تمرین‌های جلسه ۲۴ — Lambda و Higher-Order

## آسان

1. **lambda**: `val double = { x: Int -> x * 2 }` بنویسید.
2. **HOF**: تابعی بنویسید که `operation: (Int) -> Int` بگیرد.
3. **trailing**: با trailing lambda صدا بزنید.

## متوسط

4. **closure**: تابعی بنویسید که lambda برگرداند.
5. **function reference**: `::isEven` را به filter بدهید.

## سخت

6. **compose**: سه lambda را زنجیره کنید.
7. **generic HOF**: `fun <T, R> List<T>.mapWith(transform: (T) -> R): List<R>` بنویسید.
