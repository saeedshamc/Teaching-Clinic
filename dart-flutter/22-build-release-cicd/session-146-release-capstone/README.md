# جلسه ۱۴۶ — پروژهٔ capstone: Release Pipeline

## اهداف یادگیری
- ترکیب flavors + signing + CI/CD
- Release checklist کامل
- Multi-platform release (Android + iOS)
- Version management
- Rollback strategy

## پیش‌نیازها
- جلسات ۱۴۲–۱۴۵

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Production-Ready** بسازید که:

### Features
1. Flavors (dev/staging/prod) با `--dart-define`
2. Release signing پیکربندی شده
3. GitHub Actions workflow برای test + build + deploy
4. Version management در pubspec.yaml
5. Pre-release checklist
6. Multi-platform support (Android + iOS)

### ساختار
```
lib/
  main.dart
  flavor.dart
  app.dart
test/
  widget_test.dart
.github/
  workflows/
    ci.yml
    release.yml
android/
  key.properties (gitignored)
ios/
  ExportOptions.plist
```

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## Deliverables
- اپ با flavors
- CI/CD workflow
- Release checklist
- README با deployment guide

**جلسه بعد:** فاز ۱۰ ادامه — Dart Server-side.
