# راه‌حل تمرین‌های جلسه ۱۴۵

## آسان

```kotlin
testImplementation(libs.paparazzi)
testImplementation(libs.robolectric)
```

## متوسط

```kotlin
private val paparazzi = Paparazzi(deviceConfig = DeviceConfig.PIXEL_5)

@Test
fun patientCard() {
    paparazzi.snapshot {
        composeTestRule.setContent { PatientCard("Sara", "101") }
    }
}
```

## سخت

```bash
./gradlew recordPaparazziDebug   # baseline
./gradlew verifyPaparazziDebug   # CI check
```
