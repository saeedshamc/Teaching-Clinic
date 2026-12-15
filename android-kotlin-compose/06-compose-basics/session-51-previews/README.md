# جلسه ۵۱ — Preview

## اهداف یادگیری

- `@Preview` را بفهمید و استفاده کنید.
- Preview parameters مختلف را بشناسید.
- Dark mode و font scale preview بسازید.
- Interactive preview را امتحان کنید.
- Preview best practices را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۵۰ کامل شده باشد.

## زمان پیشنهادی

۴۰ دقیقه.

---

## بخش ۱ — Preview چیست؟

`@Preview` به Android Studio می‌گوید یک composable را بدون اجرا روی دستگاه preview کند:

```kotlin
@Preview(showBackground = true)
@Composable
fun MyPreview() {
    MyComponent()
}
```

Preview در design tab Android Studio نمایش داده می‌شود — real-time rendering بدون emulator.

---

## بخش ۲ — Preview Parameters

```kotlin
@Preview(
    showBackground = true,           // background رنگی
    backgroundColor = 0xFFFAFAFA,    // background color
    name = "Light Mode",             // نام preview
    widthDp = 360,                   // عرض
    heightDp = 640,                  // ارتفاع
    fontScale = 1.0f,                 // font scale
    uiMode = Configuration.UI_MODE_NIGHT_YES,  // dark mode
    locale = "fa"                    // زبان
)
@Composable
fun MyPreview() { }
```

### پارامترهای مهم

| Parameter | کاربرد |
|---|---|
| `showBackground` | background رنگی اضافه کند |
| `backgroundColor` | رنگ background |
| `name` | نام preview در لیست |
| `widthDp`/`heightDp` | اندازه preview |
| `fontScale` | font scale |
| `uiMode` | light/dark mode |
| `locale` | زبان |
| `group` | گروه‌بندی previewها |
| `apiLevel` | API level مشخص |

---

## بخش ۳ — Dark Mode Preview

```kotlin
@Preview(uiMode = Configuration.UI_MODE_NIGHT_YES)
@Composable
fun DarkPreview() {
    MaterialTheme {
        MyComponent()
    }
}
```

یا برای هر دو:

```kotlin
@Preview(name = "Light")
@Composable
fun LightPreview() { MyComponent() }

@Preview(name = "Dark", uiMode = Configuration.UI_MODE_NIGHT_YES)
@Composable
fun DarkPreview() { MyComponent() }
```

---

## بخش ۴ — Font Scale Preview

```kotlin
@Preview(fontScale = 1.5f)
@Composable
fun LargeFontPreview() { MyComponent() }

@Preview(fontScale = 2.0f)
@Composable
fun XLFontPreview() { MyComponent() }
```

برای تست accessibility font scale.

---

## بخش ۵ — Multiple Previews

```kotlin
@Preview(name = "Phone", widthDp = 360, heightDp = 640)
@Preview(name = "Tablet", widthDp = 800, heightDp = 1280)
@Preview(name = "Foldable", widthDp = 673, heightDp = 841)
@Composable
fun MultiDevicePreview() { MyComponent() }
```

---

## بخش ۶ — Preview with Parameters

```kotlin
@Preview(name = "Active", showBackground = true)
@Composable
fun ActivePreview() {
    UserCard(name = "Ali", isActive = true)
}

@Preview(name = "Inactive", showBackground = true)
@Composable
fun InactivePreview() {
    UserCard(name = "Sara", isActive = false)
}
```

---

## بخش ۷ — Interactive Preview

در Android Studio Hedgehog+، preview interactive است — می‌توانید:

- روی دکمه کلیک کنید
- state تغییر دهید
- scroll کنید

برای interactive preview:

```kotlin
@Preview(showBackground = true)
@Composable
fun InteractivePreview() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Count: $count")
    }
}
```

---

## بخش ۸ — Preview Best Practices

1. **Preview برای هر composable مهم** — نه لزوماً همه
2. **Preview با state مختلف** — light/dark, empty/full
3. **Preview با device sizes** — phone/tablet
4. **Preview بدون dependencies** — composable باید standalone باشد
5. **Preview با theme** — `MaterialTheme` wrap کنید

---

## بخش ۹ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `@Preview` | برای composableهای مهم اضافه کنید |
| preview بدون theme | `MaterialTheme { }` wrap کنید |
| preview با parameters پیچیده | simple data برای preview بسازید |
| forget `showBackground` | برای بهتر دیده شدن اضافه کنید |
| preview در production | `@Preview` در release build حذف می‌شود |

---

## جمع‌بندی

در این جلسه `@Preview`، parameters، dark mode، font scale، multi-device و interactive preview را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-52-state-hoisting-udf/` — State Hoisting و UDF
