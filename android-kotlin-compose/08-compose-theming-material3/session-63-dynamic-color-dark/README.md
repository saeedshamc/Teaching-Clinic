# جلسه ۶۳ — Dynamic Color و Dark Mode

## اهداف یادگیری

- Dynamic Color (Material You) را بشناسید.
- `isSystemInDarkTheme` را استفاده کنید.
- `dynamicLightColorScheme`/`dynamicDarkColorScheme` را برای API 31+ استفاده کنید.
- Dark mode را در کل اپ consistent نگه دارید.
- Theme preference را persist کنید.

## پیش‌نیازها

- جلسهٔ ۶۲ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dynamic Color (Material You)

Android 12+ (API 31+) از wallpaper کاربر color scheme می‌سازد:

```kotlin
@Composable
fun MyTheme(darkTheme: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val colorScheme = when {
        Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context)
            else dynamicLightColorScheme(context)
        }
        darkTheme -> DarkColors
        else -> LightColors
    }
    MaterialTheme(colorScheme = colorScheme, content = content)
}
```

### Fallback

برای API < 31 از `lightColorScheme`/`darkColorScheme` سفارشی استفاده کنید.

---

## بخش ۲ — isSystemInDarkTheme

```kotlin
val darkTheme = isSystemInDarkTheme()  // true اگر system dark mode فعال باشد
```

این composable به system setting گوش می‌دهد — وقتی user dark mode را toggle کند، UI به‌روز می‌شود.

---

## بخش ۳ — Theme Preference

### ساده — system default

```kotlin
@Composable
fun MyTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = if (isSystemInDarkTheme()) DarkColors else LightColors) {
        content()
    }
}
```

### پیشرفته — user preference

```kotlin
// DataStore یا SharedPreferences
var themeMode by remember { mutableStateOf(ThemeMode.SYSTEM) }

val darkTheme = when (themeMode) {
    ThemeMode.LIGHT -> false
    ThemeMode.DARK -> true
    ThemeMode.SYSTEM -> isSystemInDarkTheme()
}
```

---

## بخش ۴ — Status Bar و Navigation Bar

برای edge-to-edge:

```kotlin
// در Activity
WindowCompat.setDecorFitsSystemWindows(window, false)
```

برای status bar icons:

```kotlin
val isDark = isSystemInDarkTheme()
SideEffect {
    val window = (LocalView.current.context as Activity).window
    WindowCompat.getInsetsController(window, window.decorView)
        .isAppearanceLightStatusBars = !isDark
}
```

---

## بخش ۵ — Theme Switcher UI

```kotlin
enum class ThemeMode { LIGHT, DARK, SYSTEM }

@Composable
fun ThemeSwitcher(current: ThemeMode, onSelect: (ThemeMode) -> Unit) {
    Row {
        ThemeMode.entries.forEach { mode ->
            FilterChip(
                selected = current == mode,
                onClick = { onSelect(mode) },
                label = { Text(mode.name) }
            )
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `dynamicColor` بدون API check | `Build.VERSION.SDK_INT >= 31` |
| hardcoded dark/light | `isSystemInDarkTheme()` |
| فراموش کردن fallback | برای API < 31 رنگ ثابت |
| status bar بدون edge-to-edge | `setDecorFitsSystemWindows(false)` |
| theme در هر screen | یک بار در root |

---

## جمع‌بندی

در این جلسه Dynamic Color، `isSystemInDarkTheme`، theme preference و status bar را یاد گرفتید.

**جلسهٔ بعد:** `08-compose-theming-material3/session-64-rtl-persian-support/` — پشتیبانی RTL و فارسی
