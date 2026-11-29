# پروژهٔ جلسه ۴۰ — AST Evaluator

## صورت پروژه
یک evaluator برای simple expressions بسازید:
- `Expr` sealed class با subtypes: `Num`, `Add`, `Sub`, `Mul`, `Div`
- `eval(Expr)` — expression را با pattern matching ارزیابی کنید
- `Expr` را با records یا classes تعریف کنید
- `print` برای هر step

نمونه:
```
Evaluating: (2 + 3) * 4
Step: 2 + 3 = 5
Step: 5 * 4 = 20
Result: 20
```

## پاسخ
`solution/main.dart`
