# راه‌حل تمرین‌های جلسه ۵۱

## آسان

```kotlin
@Preview(showBackground = true, name = "My Preview")
@Composable
fun MyPreview() { MyComponent() }
```

## متوسط

```kotlin
@Preview(uiMode = Configuration.UI_MODE_NIGHT_YES)
@Composable
fun DarkPreview() { MyComponent() }
```

```kotlin
@Preview(fontScale = 1.5f)
@Composable
fun LargeFontPreview() { MyComponent() }
```

## سخت

```kotlin
@Preview(name = "Small", widthDp = 320, heightDp = 640)
@Preview(name = "Large", widthDp = 480, heightDp = 800)
@Composable
fun MultiPreview() { MyComponent() }
```
