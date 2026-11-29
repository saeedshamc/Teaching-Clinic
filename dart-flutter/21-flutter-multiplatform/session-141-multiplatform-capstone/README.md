# جلسه ۱۴۱ — پروژهٔ capstone: Multiplatform

## اهداف یادگیری
- اپ کامل که روی Web/Desktop/Mobile کار می‌کند
- Adaptive UI برای همهٔ screen sizes
- Platform-specific features با conditional imports
- Responsive navigation
- Cross-platform testing

## پیش‌نیازها
- جلسات ۱۳۸–۱۴۰
- آشنایی با `kIsWeb` و `defaultTargetPlatform`

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Multi-Platform Dashboard** بسازید که:

### Features
1. Adaptive layout (mobile/tablet/desktop)
2. Platform-specific navigation (bottom bar vs rail vs drawer)
3. `kIsWeb` برای web-specific features
4. `dart:io` برای file operations (با conditional imports)
5. Responsive grid با `SliverGrid`
6. Dark mode پشتیبانی
7. `flutter_test` برای همهٔ screen sizes

### ساختار
```
lib/
  main.dart
  screens/
    dashboard_screen.dart
    settings_screen.dart
    profile_screen.dart
  widgets/
    adaptive_scaffold.dart
    responsive_grid.dart
    platform_button.dart
  utils/
    breakpoints.dart
    platform_helper.dart
test/
  widget_test.dart
  responsive_test.dart
```

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## Deliverables
- اپ با adaptive layout
- `flutter analyze` بدون خطا
- Tests برای mobile/tablet/desktop
- README با platform strategy

**جلسه بعد:** فاز ۱۰ — Build, Release & CI/CD.
