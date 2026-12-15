# راه‌حل تمرین‌های جلسه ۶۲

## آسان

```kotlin
MaterialTheme(
    colorScheme = lightColorScheme(primary = Color(0xFF006874))
) { }
```

## متوسط

```kotlin
darkColorScheme(primary = Color(0xFF9CF1FF))
```

```kotlin
Typography(bodyLarge = TextStyle(fontSize = 16.sp))
```

## سخت

```kotlin
val dynamicColors = if (Build.VERSION.SDK_INT >= 31) {
    dynamicLightColorScheme(context)
} else {
    lightColorScheme()
}
```
