# راه‌حل تمرین‌های جلسه ۶۴

## آسان

```kotlin
Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back")
```

```kotlin
Modifier.padding(start = 16.dp)  // نه left
```

## متوسط

```kotlin
val direction = LocalLayoutDirection.current
if (direction == LayoutDirection.Rtl) { /* RTL UI */ }
```

```xml
<!-- values-fa/strings.xml -->
<string name="app_name">اپ من</string>
```

## سخت

```kotlin
// Bidi text — Compose به‌طور خودکار handle می‌کند
Text("سلام Hello ")
```

```kotlin
// Persian numbers
val persianDigits = "۰۱۲۳۴۵۶۷۸۹"
val number = "123".map { persianDigits[it - '0'] }.joinToString("")
```
