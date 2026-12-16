# جلسه ۱۳۰ — Biometric و Glance Widgets

## اهداف یادگیری

- `BiometricManager` برای checking biometric availability.
- `BiometricPrompt` برای authentication.
- `BIOMETRIC_STRONG` در برابر `BIOMETRIC_WEAK`.
- Glance برای home screen widgets.
- `GlanceAppWidget` و `GlanceAppWidgetReceiver`.
- Widget state management.

## پیش‌نیازها

- جلسهٔ ۱۲۹ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
biometric = "1.1.0"
glance = "1.1.1"
biometric = { group = "androidx.biometric", name = "biometric", version.ref = "biometric" }
glance-appwidget = { group = "androidx.glance", name = "glance-appwidget", version.ref = "glance" }
```

---

## بخش ۲ — BiometricManager

```kotlin
val biometricManager = BiometricManager.from(context)
val canAuthenticate = biometricManager.canAuthenticate(
    BiometricManager.Authenticators.BIOMETRIC_STRONG
) == BiometricManager.BIOMETRIC_SUCCESS
```

| Result | معنی |
|---|---|
| `BIOMETRIC_SUCCESS` | آماده |
| `BIOMETRIC_ERROR_NO_HARDWARE` | hardware ندارد |
| `BIOMETRIC_ERROR_HW_UNAVAILABLE` | hardware unavailable |
| `BIOMETRIC_ERROR_NONE_ENROLLED` | هیچ biometric ثبت نشده |

---

## بخش ۳ — BiometricPrompt

```kotlin
val promptInfo = BiometricPrompt.PromptInfo.Builder()
    .setTitle("Authenticate")
    .setSubtitle("Use biometric to login")
    .setNegativeButtonText("Cancel")
    .build()

val biometricPrompt = BiometricPrompt(activity, executor,
    object : BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
            // Success
        }
        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
            // Error
        }
    }
)

biometricPrompt.authenticate(promptInfo)
```

---

## بخش ۴ — Glance Widget

```kotlin
class PatientWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            Column(
                modifier = GlanceModifier.fillMaxSize(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text("Patients Today")
                Text("5 appointments")
            }
        }
    }
}

class PatientWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = PatientWidget()
}
```

---

## بخش ۵ — Widget Manifest

```xml
<receiver
    android:name=".PatientWidgetReceiver"
    android:exported="false">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/patient_widget_info" />
</receiver>
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `canAuthenticate` check | قبل از `authenticate` |
| `BIOMETRIC_WEAK` برای sensitive data | `BIOMETRIC_STRONG` استفاده کنید |
| forget `GlanceAppWidgetReceiver` | در Manifest declare کنید |
| `provideGlance` بدون `provideContent` | `provideContent` لازم است |
| widget بدون update | `updateAppWidgetState` برای dynamic data |

---

## جمع‌بندی

در این جلسه `BiometricManager`، `BiometricPrompt` و Glance widgets را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-131-photo-gallery-project/` — پروژه گالری عکس
