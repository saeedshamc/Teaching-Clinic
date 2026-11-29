# پاسخ تمرین‌های جلسه ۱۴۴

## آسان

### ۱. Version
```yaml
version: 1.1.0+2  # versionName=1.1.0, versionCode=2
```

### ۲. Build AAB
```bash
flutter build appbundle --release
# خروجی: build/app/outputs/bundle/release/app-release.aab
```

## متوسط

### ۳. Fastlane
```ruby
# fastlane/Fastfile
lane :beta do
  build_app(scheme: "Runner")
  upload_to_testflight
end
```

### ۴. Build IPA
```bash
flutter build ipa --release
# خروجی: build/ios/ipa/*.ipa
```

## سخت

### ۵. Shorebird
```bash
shorebird init
shorebird release android
shorebird patch android  # OTA update
```

### ۶. Codemagic
```yaml
# codemagic.yaml
workflows:
  ios-release:
    scripts:
      - flutter build ipa --release
      - app-store-connect publish
```
