# راه‌حل تمرین‌های جلسهٔ ۱۷۱

## آسان
```kotlin
@Composable
fun ClinicTextField(value: String, onValueChange: (String) -> Unit,
                    label: String, error: String? = null) {
    OutlinedTextField(
        value = value, onValueChange = onValueChange,
        label = { Text(label) }, isError = error != null,
        supportingText = { error?.let { Text(it) } }
    )
}
```

## متوسط
```kotlin
var screen by remember { mutableStateOf("home") }
when (screen) {
    "home" -> HomeScreen(onNavigate = { screen = it })
    "detail" -> DetailScreen(onBack = { screen = "home" })
}
```
`expect fun hapticFeedback()` — androidMain: `view.performHapticFeedback(...)`، jvmMain: `Unit`.

## سخت
```kotlin
expect class Clipboard {
    fun copy(text: String)
    fun paste(): String?
}
// androidMain: actual با android.content.ClipboardManager
// jvmMain: actual با java.awt.Toolkit.getDefaultToolkit().systemClipboard
```
`ClinicCard(onClick: (() -> Unit)? = null)` → اگر null باشد `Modifier.clickable` اعمال نشود.
