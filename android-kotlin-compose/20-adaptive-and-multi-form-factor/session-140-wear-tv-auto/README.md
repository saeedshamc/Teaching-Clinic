# جلسه ۱۴۰ — Wear OS، TV و Auto

## اهداف یادگیری

- Android TV با Compose و DPAD navigation.
- `LEANBACK_LAUNCHER` در Manifest.
- Wear OS و Wear Compose.
- Android Auto templates و `CarAppService`.
- تفاوت هر پلتفرم و الگوهای UI.

## پیش‌نیازها

- جلسهٔ ۱۳۹ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Android TV

همان Compose UI روی TV کار می‌کند — فقط navigation با DPAD (دکمه‌های جهت‌نما) است.

### Manifest

```xml
<intent-filter>
    <action android:name="android.intent.action.MAIN" />
    <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
</intent-filter>
```

`LEANBACK_LAUNCHER` اپ را در Android TV launcher نشان می‌دهد.

### DPAD Navigation

```kotlin
Modifier.onKeyEvent { event ->
    if (event.nativeKeyEvent.action == KeyEvent.ACTION_DOWN) {
        when (event.nativeKeyEvent.keyCode) {
            KeyEvent.KEYCODE_DPAD_DOWN -> { /* next item */ true }
            KeyEvent.KEYCODE_DPAD_UP -> { /* prev item */ true }
            KeyEvent.KEYCODE_DPAD_CENTER -> { /* select */ true }
            else -> false
        }
    } else false
}
```

روی TV، سیستم focus را بین آیتم‌های focusable جابه‌جا می‌کند — `DPAD_CENTER` معادل click است.

---

## بخش ۲ — Wear OS

ساعت هوشمند — صفحه‌نمایش گرد و کوچک.

```toml
wear-compose-foundation = { group = "androidx.wear.compose", name = "compose-foundation", version = "1.4.0" }
wear-compose-material3 = { group = "androidx.wear.compose", name = "compose-material3", version = "1.4.0" }
```

```kotlin
WearApp(root = { /* content */ })
```

الگوها: `ScalingLazyColumn` برای scroll، `TimeText` برای ساعت، `Button` گرد.

---

## بخش ۳ — Android Auto

اپ media/navigation برای ماشین — template-based، نه Compose آزاد.

```kotlin
class MyCarAppService : CarAppService() {
    override fun createHostService(hostInfo: HostInfo): Session {
        return object : Session() {
            override fun onCreateScreen(intent: Intent): Screen {
                return BrowseScreen()
            }
        }
    }
}
```

Templates: `PaneTemplate`, `ListTemplate`, `GridTemplate`, `MessageTemplate`.

---

## بخش ۴ — Comparison

| پلتفرم | UI | Input | نکته |
|---|---|---|---|
| Phone | هر سایزی | Touch | WindowSizeClass |
| Tablet/Foldable | Adaptive | Touch | List-Detail |
| TV | Compose | DPAD | `LEANBACK_LAUNCHER` |
| Wear | Wear Compose | Touch/Royalty | صفحه گرد |
| Auto | Templates | Touch/Voice | `CarAppService` |

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| TV بدون `LEANBACK_LAUNCHER` | intent-filter اضافه کنید |
| فرض کردن touch روی TV | DPAD را handle کنید |
| Wear با Material3 معمولی | `wear-compose-material3` استفاده کنید |
| Auto با Compose آزاد | Template API استفاده کنید |
| یک UI برای همه | هر پلتفرم الگوی خودش را دارد |

---

## جمع‌بندی

در این جلسه مروری بر TV، Wear OS و Auto داشتید.

**جلسهٔ بعد:** `20-adaptive-and-multi-form-factor/session-141-adaptive-project/` — پروژه Adaptive
