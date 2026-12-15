# جلسه ۶۷ — بهترین‌رویه‌های Theming

## اهداف یادگیری

- Theming best practices را یاد بگیرید.
- `MaterialTheme` را در کل اپ consistent نگه دارید.
- Color tokens، typography tokens و shape tokens را استفاده کنید.
- Theme را در یک فایل جدا سازماندهی کنید.
- Common theming pitfalls را بشناسید.

## پیش‌نیازها

- جلسهٔ ۶۶ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Color Tokens

### DO — از theme بخوانید

```kotlin
Text("Title", color = MaterialTheme.colorScheme.primary)
Button { Text("Click") }  // به‌طور خودکار primary
Card { }                   // به‌طور خودکار surface
```

### DON'T — hardcode نکنید

```kotlin
Text("Title", color = Color(0xFF006874))  // ❌
Text("Error", color = Color.Red)          // ❌
Button(colors = ButtonDefaults.buttonColors(containerColor = Color.Blue))  // ❌
```

### چرا مهم است؟

- Dark mode خودکار کار می‌کند
- Consistent branding
- Easy to change theme

---

## بخش ۲ — Typography Tokens

### DO

```kotlin
Text("Title", style = MaterialTheme.typography.headlineMedium)
Text("Body", style = MaterialTheme.typography.bodyMedium)
```

### DON'T

```kotlin
Text("Title", fontSize = 24.sp, fontWeight = FontWeight.Bold)  // ❌
```

---

## بخش ۳ — Shape Tokens

### DO

```kotlin
Card(shape = MaterialTheme.shapes.medium) { }
Surface(shape = MaterialTheme.shapes.large) { }
```

### DON'T

```kotlin
Card(shape = RoundedCornerShape(12.dp))  // ❌
```

---

## بخش ۴ — Theme Organization

```
ui/theme/
├── Color.kt      # color schemes
├── Theme.kt      # MyAppTheme composable
├── Type.kt       # Typography
└── Shape.kt      # Shapes
```

### Theme.kt

```kotlin
@Composable
fun MyAppTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColors else LightColors
    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        shapes = Shapes,
        content = content
    )
}
```

### استفاده

```kotlin
setContent {
    MyAppTheme {
        MyApp()
    }
}
```

---

## بخش ۵ — Spacing Tokens

### DO — consistent spacing

```kotlin
Column(verticalArrangement = Arrangement.spacedBy(16.dp)) { }
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { }
```

### DON'T — hardcoded padding

```kotlin
Text("A", modifier = Modifier.padding(13.dp))  // ❌
Text("B", modifier = Modifier.padding(15.dp))  // ❌
```

---

## بخش ۶ — Elevation Tokens

```kotlin
Card(elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)) { }
Surface(shadowElevation = 4.dp) { }
```

برای consistent elevation.

---

## بخش ۷ — Common Pitfalls

| اشتباه | درست |
|---|---|
| hardcoded color | `MaterialTheme.colorScheme.*` |
| hardcoded text size | `MaterialTheme.typography.*` |
| hardcoded shape | `MaterialTheme.shapes.*` |
| hardcoded spacing | `Arrangement.spacedBy` یا tokens |
| theme در هر screen | یک بار در root |
| فراموش کردن dark mode | `darkColorScheme` بسازید |
| `Color.Red` برای error | `MaterialTheme.colorScheme.error` |

---

## بخش ۸ — Theme Checklist

- [ ] `lightColorScheme` با brand colors
- [ ] `darkColorScheme` با adjusted colors
- [ ] `Typography` با custom fonts (اگر لازم)
- [ ] `Shapes` با consistent corner radius
- [ ] `MyAppTheme` در یک فایل جدا
- [ ] همهٔ components از theme می‌خوانند
- [ ] هیچ hardcoded color/text size نیست
- [ ] Dark mode تست شده

---

## جمع‌بندی

در این جلسه color tokens، typography tokens، shape tokens، spacing و theming checklist را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-68-remembersaveable-derivedstate/` — rememberSaveable و derivedStateOf
