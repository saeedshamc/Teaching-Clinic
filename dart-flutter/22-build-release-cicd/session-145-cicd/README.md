# جلسه ۱۴۵ — CI/CD با GitHub Actions

## اهداف یادگیری
- GitHub Actions workflow برای Flutter
- Test, analyze, build در CI
- Cache dependencies
- Deploy به stores
- GitLab CI (مقایسه)

## پیش‌نیازها
- جلسه ۱۴۴ (Store Release)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. GitHub Actions Basics
```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.x'
          channel: stable
```

### ۲. Full Pipeline
`.github/workflows/ci.yml`:
```yaml
name: Flutter CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.x'
          channel: stable
          cache: true
      - run: flutter pub get
      - run: flutter analyze
      - run: flutter test

  build-android:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.x'
          channel: stable
      - run: flutter build apk --release --dart-define=FLAVOR=prod
      - uses: actions/upload-artifact@v4
        with:
          name: app-release.apk
          path: build/app/outputs/flutter-apk/app-release.apk
```

### ۳. Caching
```yaml
- uses: actions/cache@v4
  with:
    path: |
      ~/.pub-cache
      .dart_tool
    key: ${{ runner.os }}-pub-${{ hashFiles('**/pubspec.lock') }}
```

### ۴. Deploy به Play Store
```yaml
- name: Deploy to Play Store
  uses: r0adkll/upload-google-play@v1
  with:
    serviceAccountJsonPlainText: ${{ secrets.SERVICE_ACCOUNT_JSON }}
    packageName: com.example.app
    releaseFiles: build/app/outputs/bundle/release/app-release.aab
    track: internal
```

### ۵. GitLab CI
```yaml
# .gitlab-ci.yml
flutter:
  image: ghcr.io/cirruslabs/flutter:stable
  script:
    - flutter pub get
    - flutter analyze
    - flutter test
    - flutter build apk --release
```

## کد نمونه
`lib/main.dart` یک اپ ساده است. `.github/workflows/ci.yml` یک workflow کامل است.

## خطاهای رایج
- بدون cache → CI کند
- secrets در کد → security risk
- بدون `flutter analyze` → bugs در production

## جمع‌بندی
CI/CD اتوماسیون release را ساده می‌کند. جلسه بعد: release capstone.
