# راه‌حل تمرین‌های جلسه ۱۴۸

## آسان

Android Studio → View → Tool Windows → Profiler → CPU/Memory/Energy.

## متوسط

Layout Inspector → Show recomposition counts.

## سخت

```kotlin
val display = remember(item.id) { expensiveComputation(item) }
```

یا `derivedStateOf` برای state مشتق.
