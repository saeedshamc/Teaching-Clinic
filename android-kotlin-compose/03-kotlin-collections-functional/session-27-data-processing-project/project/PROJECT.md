# پروژه نهایی فاز ۲ — Data Analyzer

این پروژه فاز ۲ را جمع‌بندی می‌کند. کد در `src/` موجود است:

- `Models.kt` — data classها
- `Analyzer.kt` — object با توابع analysis
- `Main.kt` — تولید داده نمونه و نمایش گزارش

## اجرا

```bash
kotlinc src/*.kt -include-runtime -d analyzer.jar
java -jar analyzer.jar
```

##‌ها

- groupBy و groupingBy برای aggregation
- fold برای complex stats
- associateBy برای lookup
- sequence برای performance
- data class برای مدل‌ها
