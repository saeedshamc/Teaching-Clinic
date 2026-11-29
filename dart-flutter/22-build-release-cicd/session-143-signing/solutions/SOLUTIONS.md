# پاسخ تمرین‌های جلسه ۱۴۳

## آسان

### ۱. Keystore
```bash
keytool -genkey -v -keystore upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
```

### ۲. key.properties
```properties
storePassword=password
keyPassword=password
keyAlias=upload
storeFile=upload-keystore.jks
```
`.gitignore`:
```
key.properties
*.jks
*.keystore
```

## متوسط

### ۳. build.gradle.kts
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
        release { signingConfig = signingConfigs.getByName("release") }
    }
}
```

### ۴. Build
```bash
flutter build apk --release
flutter build appbundle --release
```

## سخت

### ۵. GitHub Actions
```yaml
env:
  KEYSTORE_BASE64: ${{ secrets.KEYSTORE_BASE64 }}
steps:
  - run: echo $KEYSTORE_BASE64 | base64 --decode > android/app/upload-keystore.jks
  - run: echo "storePassword=${{ secrets.STORE_PASSWORD }}" > android/key.properties
```

### ۶. ExportOptions.plist
```xml
<plist><dict>
  <key>method</key><string>app-store</string>
  <key>teamID</key><string>YOUR_TEAM_ID</string>
</dict></plist>
```
