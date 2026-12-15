# جلسه ۶۲ — Material 3 Theme

## اهداف یادگیری

- Material 3 theming را بشناسید.
- `lightColorScheme` و `darkColorScheme` را استفاده کنید.
- `MaterialTheme` و `colorScheme` را درک کنید.
- Typography و Shapes را تنظیم کنید.
- Theme را در کل اپ consistent نگه دارید.

## پیش‌نیازها

- جلسهٔ ۶۱ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Material 3 Color System

Material 3 یک color system جامع دارد:

| Color Role | کاربرد |
|---|---|
| `primary` | رنگ اصلی — buttons، FABs |
| `onPrimary` | متن/آیکون روی primary |
| `primaryContainer` | container با primary |
| `onPrimaryContainer` | متن روی primaryContainer |
| `secondary` | رنگ ثانویه |
| `surface` | background surface |
| `onSurface` | متن روی surface |
| `surfaceVariant` | surface متفاوت |
| `error` | خطاها |

---

## بخش ۲ — lightColorScheme

```kotlin
val LightColors = lightColorScheme(
    primary = Color(0xFF006874),
    onPrimary = Color.White,
    primaryContainer = Color(0xFF9CF1FF),
    onPrimaryContainer = Color(0xFF001F24),
    secondary = Color(0xFF4A6267),
    onSecondary = Color.White,
    surface = Color(0xFFFAFDFC),
    onSurface = Color(0xFF191C1D),
    surfaceVariant = Color(0xFFDBE4E5),
    onSurfaceVariant = Color(0xFF3F4849),
    error = Color(0xFFBA1A1A),
    onError = Color.White
)
```

### استفاده در Composable

```kotlin
Text("Hello", color = MaterialTheme.colorScheme.primary)
Button { Text("Click") }  // به‌طور خودکار primary می‌شود
Card { }                   // به‌طور خودکار surface می‌شود
```

---

## بخش ۳ — darkColorScheme

```kotlin
val DarkColors = darkColorScheme(
    primary = Color(0xFF9CF1FF),
    onPrimary = Color(0xFF00363D),
    primaryContainer = Color(0xFF004F58),
    onPrimaryContainer = Color(0xFF9CF1FF),
    surface = Color(0xFF191C1D),
    onSurface = Color(0xFFE0E3E4),
    // ...
)
```

### Dynamic Theme

```kotlin
@Composable
fun MyTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColors else LightColors
    MaterialTheme(colorScheme = colorScheme, content = content)
}
```

---

## بخش ۴ — Typography

```kotlin
val AppTypography = Typography(
    displayLarge = TextStyle(
        fontSize = 57.sp,
        fontWeight = FontWeight.Bold,
        fontFamily = FontFamily.SansSerif
    ),
    bodyLarge = TextStyle(
        fontSize = 16.sp,
        fontWeight = FontWeight.Normal
    ),
    labelLarge = TextStyle(
        fontSize = 14.sp,
        fontWeight = FontWeight.Medium
    )
)

MaterialTheme(typography = AppTypography) { }
```

استفاده:

```kotlin
Text("Title", style = MaterialTheme.typography.headlineMedium)
Text("Body", style = MaterialTheme.typography.bodyLarge)
```

---

## بخش ۵ — Shapes

```kotlin
val AppShapes = Shapes(
    small = RoundedCornerShape(4.dp),
    medium = RoundedCornerShape(8.dp),
    large = RoundedCornerShape(16.dp)
)

MaterialTheme(shapes = AppShapes) { }
```

استفاده:

```kotlin
Card(shape = MaterialTheme.shapes.medium) { }
```

---

## بخش ۶ — Theme Structure

```kotlin
// Theme.kt
private val LightColors = lightColorScheme(...)
private val DarkColors = darkColorScheme(...)

@Composable
fun MyAppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = AppTypography,
        shapes = AppShapes,
        content = content
    )
}
```

### استفاده در Activity

```kotlin
setContent {
    MyAppTheme {
        MyApp()
    }
}
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| hardcoded color | `MaterialTheme.colorScheme.*` |
| hardcoded text size | `MaterialTheme.typography.*` |
| فراموش کردن dark theme | `darkColorScheme` بسازید |
| `MaterialTheme` در هر composable | یک بار در root |
| color بدون `onColor` | `onPrimary` برای متن روی primary |

---

## جمع‌بندی

در این جلسه Material 3 color system، lightColorScheme، darkColorScheme، Typography و Shapes را یاد گرفتید.

**جلسهٔ بعد:** `08-compose-theming-material3/session-63-dynamic-color-dark/` — Dynamic Color و Dark Mode
