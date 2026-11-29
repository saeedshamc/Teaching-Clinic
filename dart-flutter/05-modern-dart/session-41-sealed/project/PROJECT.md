# پروژهٔ جلسه ۴۱ — Result Type

## صورت پروژه
یک `Result<T>` sealed class بسازید:
- `Success<T>` — data با value
- `Failure<T>` — error message
- `Loading<T>` — loading state
- `map`, `flatMap`, `when` methods
- `Result` را با pattern matching استفاده کنید

نمونه:
```
Result<int>.success(42) → Success(42)
Result<int>.failure('error') → Failure(error)
Result<int>.loading() → Loading
```

## پاسخ
`solution/main.dart`
