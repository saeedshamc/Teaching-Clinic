# جلسه ۱۴۳ — امضای اپ (App Signing)

## اهداف یادگیری
- Keystore و keytool
- `key.properties` برای Android
- Upload key vs App Signing key (Play App Signing)
- iOS code signing و provisioning profiles
- مدیریت secrets در CI

## پیش‌نیازها
- جلسه ۱۴۲ (Flavors)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. چرا امضا؟
- Android: بدون امضا نمی‌توانید APK/AAB نصب کنید
- iOS: بدون provisioning profile نمی‌توانید build بگیرید
- Emza هویت developer شماست

### ۲. ساخت Keystore (Android)
```bash
keytool -genkey -v -keystore upload-keystore.jks \
  -keyalg RSA -keysize 2048 -validity 10000 -alias upload
```
- `upload-keystore.jks` را در `.gitignore` بگذارید!
- `key.properties` بسازید:
```properties
storePassword=YOUR_PASSWORD
keyPassword=YOUR_PASSWORD
keyAlias=upload
storeFile=/path/to/upload-keystore.jks
```

### ۳. پیکربندی `android/app/build.gradle.kts`
```kotlin
def keystoreProperties = Properties()
def keystorePropertiesFile = rootProject.file("key.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(FileInputStream(keystorePropertiesFile))
}
android {
    signingConfigs {
        create("release") {
            keyAlias = keystoreProperties["keyAlias"] as String?
            keyPassword = keystoreProperties["keyPassword"] as String?
            storeFile = keystoreProperties["storeFile"]?.let { file(it) }
            storePassword = keystoreProperties["storePassword"] as String?
        }
    }
    buildTypes {
        release {
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

### ۴. Play App Signing
Google Play کلید اپ را مدیریت می‌کند — شما فقط upload key می‌دهید. در Play Console فعال کنید.

### ۵. iOS Signing
- Xcode → Signing & Capabilities → Team + Bundle Identifier
- Automatic signing برای development
- Manual برای distribution
- `ExportOptions.plist` برای CI

### ۶. CI/CD برای secrets
```yaml
# GitHub Actions
env:
  KEYSTORE_BASE64: ${{ secrets.KEYSTORE_BASE64 }}
steps:
  - run: echo $KEYSTORE_BASE64 | base64 --decode > android/app/upload-keystore.jks
```

## کد نمونه
`lib/main.dart` یک اپ ساده است که نشان می‌دهد signing به کد Flutter مربوط نیست.

## خطاهای رایج
- commit کردن keystore یا `key.properties`
- `keyAlias` اشتباه
- iOS: provisioning profile منقضی

## جمع‌بندی
امضای صحیح برای release ضروری است. جلسه بعد: انتشار روی فروشگاه‌ها.
