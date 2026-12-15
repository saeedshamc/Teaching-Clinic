# راه‌حل تمرین‌های جلسه ۶۶

## آسان

```kotlin
private val LightColors = lightColorScheme(primary = Color(0xFF006874))
MaterialTheme(colorScheme = if (dark) DarkColors else LightColors) { }
```

## متوسط

```kotlin
Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)) { }
```

## سخت

```kotlin
data class ClinicColors(
    val primary: Color,
    val secondary: Color,
    // ...
)
```
