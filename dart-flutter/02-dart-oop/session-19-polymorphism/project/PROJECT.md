# پروژهٔ جلسه ۱۹ — ماشین‌حساب چندعملگری

## صورت پروژه
یک `Calculator` بسازید که operation را به‌صورت polymorphic پشتیبانی کند:
- `Operation` enum یا abstract class با `compute(a, b)`
- `AddOperation`, `SubtractOperation`, `MultiplyOperation`, `DivideOperation`
- `Calculator` که operation را بگیرد و `calculate(a, b)` را صدا بزند

نمونه:
```
AddOperation: 5 + 3 = 8
DivideOperation: 10 / 2 = 5.0
```

## پاسخ
`solution/main.dart`
