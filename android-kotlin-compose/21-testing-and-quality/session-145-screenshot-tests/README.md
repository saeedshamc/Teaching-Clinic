# جلسه ۱۴۵ — Screenshot Test

## اهداف یادگیری

- Paparazzi برای JVM screenshot testing (بدون emulator).
- `Paparazzi` rule و `snapshot` block.
- `DeviceConfig` برای دستگاه‌های مختلف.
- `recordPaparazziDebug` و `verifyPaparazziDebug`.
- Robolectric برای اجرای Android API روی JVM.

## پیش‌نیازها

- جلسهٔ ۱۴۴ کامل شده باشد.
- Compose UI Test (جلسهٔ ۱۴۳).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Screenshot Test؟

UI test رفتاری را چک می‌کند؛ screenshot test **ظاهر** را — تغییرات ظاهری ناخواسته را می‌گیرد.

---

## بخش ۲ — Dependencies

```toml
paparazzi = "1.3.5"
robolectric = "4.14.1"

paparazzi = { group = "app.cash.paparazzi", name = "paparazzi", version.ref = "paparazzi" }
robolectric = { group = "org.robolectric", name = "robolectric", version.ref = "robolectric" }
```

```kotlin
plugins {
    alias(libs.plugins.paparazzi)
}

testImplementation(libs.paparazzi)
testImplementation(libs.robolectric)
testImplementation(libs.androidx.compose.ui.test.junit4)
```

---

## بخش ۳ — Test

```kotlin
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class PatientCardScreenshotTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    private val paparazzi = Paparazzi(deviceConfig = DeviceConfig.PIXEL_5)

    @Test
    fun patientCard() {
        paparazzi.snapshot {
            composeTestRule.setContent {
                PatientCard(name = "Sara Ahmadi", room = "101")
            }
        }
    }
}
```

---

## بخش ۴ — Record و Verify

```bash
./gradlew recordPaparazziDebug   # screenshotهای baseline را بساز
./gradlew verifyPaparazziDebug   # با baseline مقایسه کن
```

تصاویر در `src/test/snapshots/` ذخیره می‌شوند — آن‌ها را commit کنید.

---

## بخش ۵ — DeviceConfig

```kotlin
Paparazzi(deviceConfig = DeviceConfig.PIXEL_5)
Paparazzi(deviceConfig = DeviceConfig.NEXUS_5)
Paparazzi(deviceConfig = DeviceConfig.NEXUS_5.copy(
    screenWidth = 1080,
    screenHeight = 1920
))
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `annotations.Config` | در ۱٫۳.x annotation نیست — از constructor استفاده کنید |
| بدون `GraphicsMode.NATIVE` | برای render واقعی لازم است |
| screenshot را commit نکنید | baseline را commit کنید |
| `verify` بدون `record` | اول `record` اجرا کنید |
| تست در `androidTest` | Paparazzi در `test` (JVM) است |

---

## جمع‌بندی

در این جلسه Paparazzi برای screenshot testing را یاد گرفتید.

**جلسهٔ بعد:** `21-testing-and-quality/session-146-lint-detekt-ktlint/` — Lint، Detekt و ktlint
