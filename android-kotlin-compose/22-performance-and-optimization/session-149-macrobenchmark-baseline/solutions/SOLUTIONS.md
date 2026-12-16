# راه‌حل تمرین‌های جلسه ۱۴۹

## آسان

```kotlin
androidTestImplementation(libs.benchmark.macro.junit4)
androidTestImplementation(libs.uiautomator)
```

## متوسط

```kotlin
benchmarkRule.measureRepeated(
    packageName = "com.example.template",
    metrics = listOf(StartupTimingMetric()),
    compilationMode = CompilationMode.None(),
    startupMode = StartupMode.COLD,
    iterations = 10,
    setupBlock = { pressHome() }
) { startActivityAndWait() }
```

## سخت

```kotlin
class BaselineProfileGenerator {
    @get:Rule val rule = BaselineProfileRule()

    @Test
    fun generate() {
        rule.collect("com.example.template") {
            startActivityAndWait()
            device.wait(Until.hasObject(By.text("Item 1")), 5000)
            // scroll through key screens
        }
    }
}
```
