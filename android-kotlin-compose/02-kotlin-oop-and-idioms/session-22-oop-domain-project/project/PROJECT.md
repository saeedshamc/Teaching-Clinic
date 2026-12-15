# پروژه نهایی فاز ۲ — سیستم بانکی

این پروژه فاز ۲ را جمع‌بندی می‌کند. کد در `src/` موجود است:

- `Account.kt` — abstract + Savings + Checking
- `Transaction.kt` — sealed class + data class
- `Bank.kt` — object singleton
- `Main.kt` — سناریوی استفاده

## اجرا

```bash
kotlinc src/*.kt -include-runtime -d bank.jar
java -jar bank.jar
```

##‌ها

- encapsulation با `protected set`
- inheritance و polymorphism
- sealed class برای transaction
- singleton با object
- validation با require
