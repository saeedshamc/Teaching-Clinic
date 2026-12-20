# جلسهٔ ۱۷۳ — Signing و Keystore

## اهداف یادARNING
- فهم APK/AAB signing و چرا لازم است
- ساخت release keystore با `keytool`
- `signingConfigs` در Gradle بدون hardcode secrets
- تفاوت debug keystore و release keystore
- Play App Signing و upload key

## پیش‌نیازها
- Gradle Kotlin DSL
- آشنایی با Gradle build types

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا Sign؟

Android برای امنیت، هر APK/AAB را باید با یک کلید امضا کند:
- اثبات «این اپ از توسعه‌دهندهٔ ادعاشده است»
- امکان update امن (امضای جدید باید با قدیمی match شود)
- Play Store برای release بدون امضا reject می‌کند

## مبحث ۲ — دو نوع keystore

| | Debug | Release |
|---|---|---|
| ساخت خودکار | `~/.android/debug.keystore` | دستی با keytool |
| پسورد | android/android | قوی و مخفی |
| اعتبار | ۳۰ سال (auto) | ~۲۵-۳۰ سال |
| استفاده | توسعهٔ روزمره | انتشار فروشگاه |

## مبحث ۳ — ساخت Release Keystore

```bash
keytool -genkey -v \
  -keystore clinic-release.keystore \
  -alias clinic \
  -keyalg RSA -keysize 2048 -validity 10000
```

سپس مقادیر را در `local.properties` (gitignored) بگذارید:

```properties
storeFile=keystore/clinic-release.keystore
storePassword=***
keyAlias=clinic
keyPassword=***
```

## مبحث ۴ — signingConfigs در Gradle

```kotlin
// app/build.gradle.kts
import java.util.Properties

val localProperties = Properties().apply {
    rootProject.file("local.properties").inputStream().use { load(it) }
}
fun localProp(key: String) = localProperties.getProperty(key) ?: ""

android {
    signingConfigs {
        create("release") {
            storeFile = file(localProp("storeFile"))
            storePassword = localProp("storePassword")
            keyAlias = localProp("keyAlias")
            keyPassword = localProp("keyPassword")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

**نکته:** `local.properties` در `.gitignore` است — secrets هرگز commit نمی‌شوند.

## مبحث ۵ — Play App Signing

Google Play خودش کلید نهایی را نگه می‌دارد:
- شما فقط **upload key** را sign می‌کنید
- Play App Signing روی سرور آن را re-sign می‌کند
- اگر upload key گم شود، می‌توانید reset کنید — اما release keystore قدیمی غیرقابل reset است

## مبحث ۶ — Keystore safety

- backup از keystore + پسورد در جای امن (password manager + encrypted drive)
- گم شدن keystore = غیرممکن برای update اپ (مگر Play App Signing)
- CI/CD: keystore را به‌صورت secret/base64 در GitHub Secrets نگه دارید

## اشتباهات رایج
- commit کردن keystore یا `local.properties` با پسورد
- استفاده از debug keystore برای release
- پسورد ضعیف یا `storePassword` هاردکد در build.gradle
- عدم backup از keystore

## جمع‌بندی

`project/solution` یک release signingConfig کامل با خواندن از `local.properties` دارد — `assembleDebug` و `lint` موفق. ساخت keystore واقعی در README آمده.

**جلسهٔ بعدی:** session-174 — AAB و Play Console
