# جلسه ۶۵ — Typography، Font و Icon

## اهداف یادگیری

- Material 3 Typography scale را بشناسید.
- `TextStyle` سفارشی بسازید.
- `FontFamily` و `FontWeight` را استفاده کنید.
- Material Icons و `material-icons-extended` را بشناسید.
- Custom fonts را اضافه کنید.

## پیش‌نیازها

- جلسهٔ ۶۴ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Typography Scale

Material 3 typography scale:

| Style | Size | Weight | Use |
|---|---|---|---|
| `displayLarge` | 57sp | 400 | Hero text |
| `displayMedium` | 45sp | 400 | Large headings |
| `displaySmall` | 36sp | 400 | Section titles |
| `headlineLarge` | 32sp | 400 | Page titles |
| `headlineMedium` | 28sp | 400 | Section headers |
| `headlineSmall` | 24sp | 400 | Card titles |
| `titleLarge` | 22sp | 400 | List titles |
| `titleMedium` | 16sp | 500 | Subtitle |
| `titleSmall` | 14sp | 500 | Label |
| `bodyLarge` | 16sp | 400 | Main body |
| `bodyMedium` | 14sp | 400 | Secondary body |
| `bodySmall` | 12sp | 400 | Captions |
| `labelLarge` | 14sp | 500 | Buttons |
| `labelMedium` | 12sp | 500 | Tags |
| `labelSmall` | 11sp | 500 | Small labels |

---

## بخش ۲ — استفاده از Typography

```kotlin
Text("Page Title", style = MaterialTheme.typography.headlineMedium)
Text("Card Title", style = MaterialTheme.typography.titleMedium)
Text("Body text", style = MaterialTheme.typography.bodyMedium)
Text("Caption", style = MaterialTheme.typography.bodySmall)
```

### بدون style

```kotlin
Text("Default")  // از LocalTextStyle استفاده می‌کند
```

---

## بخش ۳ — Custom TextStyle

```kotlin
Text(
    "Custom",
    fontSize = 20.sp,
    fontWeight = FontWeight.Bold,
    fontFamily = FontFamily.Serif,
    color = MaterialTheme.colorScheme.primary,
    letterSpacing = 0.5.sp,
    textDecoration = TextDecoration.Underline
)
```

### TextStyle object

```kotlin
val CustomStyle = TextStyle(
    fontSize = 18.sp,
    fontWeight = FontWeight.Medium,
    fontFamily = FontFamily.SansSerif,
    color = Color(0xFF006874)
)

Text("Styled", style = CustomStyle)
```

---

## بخش ۴ — FontFamily

```kotlin
FontFamily.SansSerif    // default
FontFamily.Serif
FontFamily.Monospace
FontFamily.Cursive
```

### Custom font file

`res/font/myfont.ttf` را اضافه کنید:

```kotlin
val MyFont = FontFamily(Font(R.font.myfont))

Text("Custom font", fontFamily = MyFont)
```

یا چند weight:

```kotlin
val MyFont = FontFamily(
    Font(R.font.myfont_regular, FontWeight.Normal),
    Font(R.font.myfont_bold, FontWeight.Bold)
)
```

---

## بخش ۵ — Material Icons

### Icons.Filled (core)

```kotlin
Icon(Icons.Filled.Home, "Home")
Icon(Icons.Filled.Favorite, "Favorite")
Icon(Icons.Filled.Search, "Search")
Icon(Icons.Filled.Settings, "Settings")
```

### material-icons-extended

برای icons بیشتر:

```kotlin
// dependency
dependencies {
    implementation("androidx.compose.material:material-icons-extended:1.7.6")
}

Icon(Icons.Filled.AccountCircle, "Account")
Icon(Icons.Filled.Notifications, "Notifications")
```

### Icon tint و size

```kotlin
Icon(
    imageVector = Icons.Filled.Favorite,
    contentDescription = "Favorite",
    tint = Color.Red,
    modifier = Modifier.size(32.dp)
)
```

---

## بخش ۶ — Custom Icon (ImageVector)

```kotlin
val MyIcon = ImageVector.Builder(
    name = "MyIcon",
    defaultWidth = 24.dp,
    defaultHeight = 24.dp,
    viewportWidth = 24f,
    viewportHeight = 24f
).path(fill = SolidColor(Color.Black)) {
    moveTo(12f, 2f)
    // ... path data
}.build()
```

یا از SVG → ImageVector با Android Studio Vector Asset Studio.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| hardcoded text size | `MaterialTheme.typography.*` |
| hardcoded font | `FontFamily` در Typography تعریف کنید |
| icon بدون contentDescription | برای accessibility لازم است |
| icon بدون tint | `tint = Color.Unspecified` برای original color |
| font file بدون weight | `FontWeight` را در FontFamily مشخص کنید |

---

## جمع‌بندی

در این جلسه Typography scale، TextStyle سفارشی، FontFamily، Material Icons و custom fonts را یاد گرفتید.

**جلسهٔ بعد:** `08-compose-theming-material3/session-66-clinic-theme-project/` — پروژه تم کلینیک
