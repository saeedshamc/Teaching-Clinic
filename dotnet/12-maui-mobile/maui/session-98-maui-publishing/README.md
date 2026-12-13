# جلسه ۹۸ — MAUI Publishing و Distribution

## اهداف یادگیری
- Publish برای Android, iOS, Windows, macOS
- App Store vs Google Play vs sideloading
- Versioning و signing
- CI/CD برای MAUI
- Troubleshooting publish issues

## پیش‌نیازها
- جلسهٔ ۹۷

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Publish Commands

```bash
# Android — Google Play (AAB)
dotnet publish -f net10.0-android -c Release

# iOS — App Store (نیاز به Mac)
dotnet publish -f net10.0-ios -c Release

# Windows — MSIX
dotnet publish -f net10.0-windows10.0.19041.0 -c Release

# macOS — Mac Catalyst
dotnet publish -f net10.0-maccatalyst -c Release
```

## ۲. Android Publishing

```bash
# AAB برای Google Play
dotnet publish -f net10.0-android -c Release -p:AndroidPackageFormat=aab

# APK برای sideloading
dotnet publish -f net10.0-android -c Release -p:AndroidPackageFormat=apk
```

### Keystore setup
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

```xml
<!-- csproj -->
<AndroidKeyStore>true</AndroidKeyStore>
<AndroidSigningKeyStore>my-release-key.keystore</AndroidSigningKeyStore>
<AndroidSigningKeyAlias>my-key-alias</AndroidSigningKeyAlias>
<AndroidSigningKeyPass>password</AndroidSigningKeyPass>
```

## ۳. iOS Publishing

```bash
# نیاز به Mac + Xcode + Apple Developer Program ($99/year)
dotnet publish -f net10.0-ios -c Release

# یا از Visual Studio → Archive → Distribute
```

### Info.plist requirements
```xml
<key>CFBundleIdentifier</key>
<string>com.company.myapp</string>
<key>CFBundleShortVersionString</key>
<string>1.0.0</string>
<key>CFBundleVersion</key>
<string>1</string>
```

## ۴. Windows Publishing

```bash
# MSIX package
dotnet publish -f net10.0-windows10.0.19041.0 -c Release

# یا unpackaged exe
dotnet publish -f net10.0-windows10.0.19041.0 -c Release -p:WindowsPackageType=None
```

## ۵. Versioning

```xml
<ApplicationDisplayVersion>1.0.0</ApplicationDisplayVersion>
<ApplicationVersion>1</ApplicationVersion>
```

- `DisplayVersion` = user-facing (1.0.0)
- `Version` = build number (integer)

## ۶. Distribution Channels

| Platform | Channel | Requirements |
|---|---|---|
| Android | Google Play | Developer account ($25) |
| Android | Sideload APK | Users enable unknown sources |
| iOS | App Store | Apple Developer ($99/year) |
| iOS | TestFlight | Beta testing |
| Windows | MS Store | Partner Center account |
| Windows | Sideload MSIX | Enterprise cert |

## ۷. CI/CD برای MAUI

```yaml
# GitHub Actions
- name: Build Android
  run: dotnet publish -f net10.0-android -c Release
- name: Build iOS
  run: dotnet publish -f net10.0-ios -c Release
  # needs macOS runner
- name: Build Windows
  run: dotnet publish -f net10.0-windows10.0.19041.0 -c Release
```

## ۸. Best Practices

- همیشه Release build برای production
- Keystore/signing certificate را secure نگه دارید
- Version number را برای هر release افزایش دهید
- Test روی real devices قبل از publish
- App Store review time را در نظر بگیرید (۱-۷ روز)

## ۹. Troubleshooting

| Problem | Solution |
|---|---|
| iOS build fails on Windows | نیاز به Mac runner |
| Android signing fails | Keystore password/alias check |
| MSIX install fails | Certificate trust issue |
| App Store rejection | Review guidelines check |

## جمع‌بندی
- `dotnet publish` برای هر platform
- Android → AAB برای Play Store
- iOS → نیاز به Mac
- Windows → MSIX یا unpackaged
- فاز ۷ تمام شد!
