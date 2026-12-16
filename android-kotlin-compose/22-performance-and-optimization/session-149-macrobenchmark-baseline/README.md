# جلسه ۱۴۹ — Macrobenchmark و Baseline Profile

## اهداف یادگیری

- Macrobenchmark برای end-to-end performance.
- `MacrobenchmarkRule` و `measureRepeated`.
- `StartupTimingMetric` و `FrameTimingMetric`.
- `CompilationMode` برای AOT/JIT.
- Baseline Profile برای بهبود startup و scroll.

## پیش‌نیازها

- جلسهٔ ۱۴۸ کامل شده باشد.
- دستگاه واقعی برای اجرای دقیق (نه emulator).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Macrobenchmark؟

Microbenchmark (JUnit) برای توابع کوچک است؛ Macrobenchmark برای سناریوهای واقعی (startup، scroll، navigation).

---

## بخش ۲ — Dependencies

```toml
benchmark = "1.3.4"
uiautomator = "2.3.0"

benchmark-macro-junit4 = { group = "androidx.benchmark", name = "benchmark-macro-junit4", version.ref = "benchmark" }
uiautomator = { group = "androidx.test.uiautomator", name = "uiautomator", version.ref = "uiautomator" }
```

```kotlin
androidTestImplementation(libs.benchmark.macro.junit4)
androidTestImplementation(libs.uiautomator)
```

> در production، benchmark را در module جداگانه (`benchmark/`) قرار دهید تا release APK را آلوده نکند.

---

## بخش ۳ — Startup Benchmark

```kotlin
@Test
fun coldStartup() {
    benchmarkRule.measureRepeated(
        packageName = "com.example.template",
        metrics = listOf(StartupTimingMetric()),
        compilationMode = CompilationMode.None(),
        startupMode = StartupMode.COLD,
        iterations = 10,
        setupBlock = { pressHome() }
    ) {
        startActivityAndWait()
    }
}
```

| Mode | معنی |
|---|---|
| `COLD` | process کاملاً جدید |
| `WARM` | process موجود، activity جدید |
| `CompilationMode.None()` | بدون AOT |
| `CompilationMode.Partial()` | با baseline profile |

---

## بخش ۴ — Scroll Benchmark

```kotlin
benchmarkRule.measureRepeated(
    packageName = "com.example.template",
    metrics = listOf(FrameTimingMetric()),
    compilationMode = CompilationMode.None(),
    startupMode = StartupMode.WARM,
    iterations = 5,
    setupBlock = {
        pressHome()
        startActivityAndWait()
        device.wait(Until.hasObject(By.text("Item 1")), 5000)
    }
) {
    device.swipe(centerX, bottom, centerX, top, 10)
    device.waitForIdle()
}
```

---

## بخش ۵ — Baseline Profile

Baseline Profile به ART می‌گوید کدام کدها را AOT compile کند — startup و scroll را ۳۰٪+ سریع‌تر می‌کند.

```kotlin
class BaselineProfileGenerator {
    @get:Rule val rule = BaselineProfileRule()

    @Test
    fun generate() {
        rule.collect("com.example.template") {
            startActivityAndWait()
            // navigate through key screens
        }
    }
}
```

سپس `baseline-prof.txt` را در `src/main/` قرار دهید.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| benchmark روی emulator | دستگاه واقعی لازم است |
| `iterations` کم | حداقل ۱۰ برای startup |
| بدون `pressHome` در setup | state را reset کنید |
| benchmark در module app | module جداگانه بهتر است |
| بدون baseline profile | `BaselineProfileRule` اضافه کنید |

---

## جمع‌بندی

در این جلسه Macrobenchmark و Baseline Profile را یاد گرفتید.

**جلسهٔ بعد:** `22-performance-and-optimization/session-150-r8-proguard/` — R8 و ProGuard
