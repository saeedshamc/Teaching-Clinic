# پاسخ تمرین‌های جلسه ۱۴۵

## آسان

### ۱. ci.yml
فایل `.github/workflows/ci.yml` را با محتوای بالا بسازید.

### ۲. Analyze + Test
```yaml
- run: flutter analyze
- run: flutter test
```

## متوسط

### ۳. Cache
```yaml
- uses: subosito/flutter-action@v2
  with:
    flutter-version: '3.x'
    channel: stable
    cache: true
```

### ۴. Build AAB
```yaml
- run: flutter build appbundle --release
- uses: actions/upload-artifact@v4
  with:
    name: app-release.aab
    path: build/app/outputs/bundle/release/app-release.aab
```

## سخت

### ۵. Deploy Play Store
```yaml
- name: Deploy
  uses: r0adkll/upload-google-play@v1
  with:
    serviceAccountJsonPlainText: ${{ secrets.SERVICE_ACCOUNT_JSON }}
    packageName: com.example.app
    releaseFiles: build/app/outputs/bundle/release/app-release.aab
    track: internal
```

### ۶. GitLab CI
```yaml
flutter:
  image: ghcr.io/cirruslabs/flutter:stable
  script:
    - flutter pub get
    - flutter analyze
    - flutter test
    - flutter build apk --release
```
