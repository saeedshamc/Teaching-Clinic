# راه‌حل تمرین‌های جلسه ۲۷

## آسان

```kotlin
val result = Analyzer.analyze(logs)
println(result.totalLogs)
Analyzer.errorsByService(logs)
Analyzer.hourlyDistribution(logs)
```

## متوسط

### ۴. topServices
```kotlin
Analyzer.topServicesByErrors(logs, 3)
```

### ۵. custom filter
```kotlin
val timeoutErrors = logs.filter { it.level == "ERROR" && it.message.contains("timeout") }
```

## سخت

### ۶. sequence
```kotlin
val result = logs.asSequence()
    .filter { it.level == "ERROR" }
    .groupBy { it.service }
    .mapValues { it.value.size }
    .toList()
```

### ۷. report
گزارش کامل با totalLogs, errorRate, topServices, hourlyPeak را اضافه کنید.
