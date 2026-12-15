# راه‌حل تمرین‌های جلسه ۶۷

## آسان

```kotlin
// DO
color = MaterialTheme.colorScheme.primary
// DON'T
color = Color(0xFF006874)
```

```kotlin
// DO
style = MaterialTheme.typography.headlineMedium
// DON'T
style = TextStyle(fontSize = 24.sp)
```

## متوسط

```kotlin
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { }
```

## سخت

```kotlin
// Theme.kt
data class AppColors(
    val primary: Color,
    val secondary: Color
)
```
