# راه‌حل تمرین‌های جلسه ۱۳۰

## آسان

```kotlin
implementation(libs.biometric)
implementation(libs.glance.appwidget)
```

## متوسط

```kotlin
val biometricManager = BiometricManager.from(context)
val canAuthenticate = biometricManager.canAuthenticate(
    BiometricManager.Authenticators.BIOMETRIC_STRONG
) == BiometricManager.BIOMETRIC_SUCCESS
```

```kotlin
val promptInfo = BiometricPrompt.PromptInfo.Builder()
    .setTitle("Authenticate")
    .setNegativeButtonText("Cancel")
    .build()
```

## سخت

```kotlin
class PatientWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = PatientWidget()
}
```
