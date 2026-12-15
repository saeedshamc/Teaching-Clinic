# جلسه ۶۴ — پشتیبانی RTL و فارسی

## اهداف یادگیری

- RTL layout در Android و Compose را بفهمید.
- `Icons.AutoMirrored` را برای directional icons استفاده کنید.
- `padding(start/end)` به جای `left/right` استفاده کنید.
- `LocalLayoutDirection` را چک کنید.
- Persian text و `values-fa` resources را پشتیبانی کنید.

## پیش‌نیازها

- جلسهٔ ۶۳ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — RTL چیست؟

زبان‌های RTL (Right-to-Left) مثل فارسی، عربی، عبری — text از راست به چپ نوشته می‌شود.

Android به‌طور خودکار RTL را تشخیص می‌دهد وقتی system language فارسی باشد — `supportsRtl="true"` در manifest لازم است.

```xml
<application
    android:supportsRtl="true"
    ...>
```

---

## بخش ۲ — Layout در RTL

### Row در RTL

```kotlin
Row {
    Text("اول")   // سمت راست
    Text("دوم")   // سمت چپ
}
```

### padding — start/end به جای left/right

```kotlin
// BAD — در RTL خراب می‌شود
Modifier.padding(left = 16.dp)

// GOOD — در RTL درست کار می‌کند
Modifier.padding(start = 16.dp)
```

|ltr| RTL |
|---|---|---|
| `left` | `start` |
| `right` | `end` |
| `padding(left)` | `padding(start)` |
| `padding(right)` | `padding(end)` |

---

## بخش ۳ — Icons.AutoMirrored

برای directional icons (arrow back، arrow forward، send):

```kotlin
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward

// در RTL خودکار flip می‌شود
Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back")
Icon(Icons.AutoMirrored.Filled.ArrowForward, "Forward")
```

بدون `AutoMirrored`، icon در RTL به همان جهت LTR می‌ماند — اشتباه.

---

## بخش ۴ — LocalLayoutDirection

```kotlin
val layoutDirection = LocalLayoutDirection.current

if (layoutDirection == LayoutDirection.Rtl) {
    // RTL-specific UI
} else {
    // LTR UI
}
```

یا برای force کردن direction:

```kotlin
CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
    // content که RTL است
}
```

---

## بخش ۵ — Persian Resources

### strings.xml فارسی

`res/values-fa/strings.xml`:

```xml
<resources>
    <string name="app_name">اپ من</string>
    <string name="welcome">خوش آمدید</string>
    <string name="items_count">شما %1$d آیتم دارید</string>
</resources>
```

وقتی system language فارسی باشد، Android خودکار از `values-fa` استفاده می‌کند.

### عدد فارسی

```kotlin
val persianDigits = "۰۱۲۳۴۵۶۷۸۹"
val number = "123".map { persianDigits[it - '0'] }.joinToString("")
// "۱۲۳"
```

---

## بخش ۶ — Bidi Text

Compose به‌طور خودکار bidi text را handle می‌کند:

```kotlin
Text("سلام Hello World")  // درست نمایش داده می‌شود
Text("123abc سلام")       // درست نمایش داده می‌شود
```

برای کنترل بیشتر:

```kotlin
Text(
    text = "سلام",
    textDirection = TextDirection.Rtl  // یا Content
)
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `padding(left/right)` | `padding(start/end)` |
| `Icons.Filled.ArrowBack` | `Icons.AutoMirrored.Filled.ArrowBack` |
| hardcoded LTR | `LocalLayoutDirection` را چک کنید |
| فراموش کردن `supportsRtl` | در manifest اضافه کنید |
| `values/strings.xml` فقط انگلیسی | `values-fa/strings.xml` اضافه کنید |

---

## بخش ۸ — Testing RTL

1. emulator settings → language → فارسی
2. `adb shell setprop persist.sys.locale fa-IR; adb reboot`
3. Layout Inspector → direction را چک کنید

---

## جمع‌بندی

در این جلسه RTL، `Icons.AutoMirrored`، `padding(start/end)`، `LocalLayoutDirection` و Persian resources را یاد گرفتید.

**جلسهٔ بعد:** `08-compose-theming-material3/session-65-typography-fonts-icons/` — Typography، Font و Icon
