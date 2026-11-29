# جلسه ۵۱ — ساختار پروژهٔ Flutter و pubspec.yaml

## اهداف یادگیری
- ساختار کامل یک پروژهٔ Flutter
- `pubspec.yaml` — dependencies، assets، fonts
- `analysis_options.yaml` — lint rules
- `lib/` organization: screens, widgets, models, services
- `flutter pub add` برای نصب packages

## پیش‌نیازها
- جلسات ۴۸–۵۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### ساختار کامل
```
my_app/
├── lib/
│   ├── main.dart              # entry point
│   ├── app.dart               # MaterialApp root (اختیاری)
│   ├── screens/               # صفحات کامل
│   ├── widgets/               # widgetهای reusable
│   ├── models/                # data classes
│   ├── services/              # API, storage, ...
│   └── utils/                 # helpers
├── test/                      # unit + widget tests
├── assets/                    # images, fonts, json
│   ├── images/
│   └── fonts/
├── pubspec.yaml               # dependencies
├── analysis_options.yaml      # lints
└── android/ ios/ web/ ...     # platform folders
```

### pubspec.yaml
```yaml
name: my_app
description: My application
environment:
  sdk: ^3.13.4

dependencies:
  flutter:
    sdk: flutter
  http: ^1.2.0          # external package
  provider: ^6.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^6.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/fonts/
  fonts:
    - family: CustomFont
      fonts:
        - asset: assets/fonts/CustomFont-Regular.ttf
```

### نصب package
```bash
flutter pub add http          # dependency اصلی
flutter pub add --dev mockito # dev dependency
flutter pub remove http       # حذف
flutter pub get               # sync بعد از edit دستی
```

### analysis_options.yaml
```yaml
include: package:flutter_lints/flutter.yaml

linter:
  rules:
    prefer_const_constructors: true
    avoid_print: true
```

## کد مهم

`lib/` — ساختار سازمان‌یافته با screens/widgets/models.

## خطاهای رایج
- dependency را در `dev_dependencies` به‌جای `dependencies` گذاشتن
- assets را بدون declare در pubspec استفاده کردن → runtime error
- `flutter pub get` را فراموش کردن بعد از pubspec edit
- همه‌چیز را در main.dart گذاشتن →maintainability بد

## جمع‌بندی
- lib/ را به screens/widgets/models/services تقسیم کنید
- pubspec.yaml برای dependencies و assets
- analysis_options.yaml برای code quality
- `flutter pub add/remove/get` برای package management

**جلسهٔ بعد:** Hot Reload و Debug.
