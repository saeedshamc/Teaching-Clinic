# پاسخ تمرین‌های جلسه ۱۴۶

## آسان

### ۱. envied/dotenv
```yaml
dependencies:
  envied: ^0.5.0
  flutter_dotenv: ^5.1.0
```

### ۲. launch.json
```json
{
  "version": "0.2.0",
  "configurations": [
    {"name": "Dev", "program": "lib/main.dart", "args": ["--dart-define=FLAVOR=dev"]},
    {"name": "Prod", "program": "lib/main.dart", "args": ["--dart-define=FLAVOR=prod"]}
  ]
}
```

## متوسط

### ۳. release.yml
```yaml
name: Release
on:
  push:
    tags: ['v*']
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
      - run: flutter build appbundle --release --dart-define=FLAVOR=prod
      - uses: r0adkll/upload-google-play@v1
        with:
          serviceAccountJsonPlainText: ${{ secrets.SERVICE_ACCOUNT_JSON }}
          packageName: com.example.clinic
          releaseFiles: build/app/outputs/bundle/release/app-release.aab
          track: production
```

### ۴. ExportOptions.plist
```xml
<plist><dict>
  <key>method</key><string>app-store</string>
  <key>teamID</key><string>YOUR_TEAM_ID</string>
</dict></plist>
```

## سخت

### ۵. Shorebird
```bash
shorebird init
shorebird release android
shorebird patch android
```

### ۶. Fastlane
```ruby
lane :release do
  build_app(scheme: "Runner")
  upload_to_play_store(track: "production")
end
```
