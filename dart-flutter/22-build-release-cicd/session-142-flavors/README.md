# جلسه ۱۴۲ — Flavors و Build Modes

## اهداف یادگیری
- Flavors در Flutter (dev/staging/prod)
- `--dart-define` برای compile-time configuration
- Separate entry points (`main_dev.dart`, `main_prod.dart`)
- `appFlavor` و `AppFlavor` enum
- Build modes: debug, profile, release

## پیش‌نیازها
- جلسه ۵۱ (ساختار پروژه)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. Build Modes
| Mode | کاربرد | Optimize |
|---|---|---|
| `debug` | توسعه | خیر |
| `profile` | اندازه‌گیری performance | تا حدی |
| `release` | انتشار | بله |

```bash
flutter run --debug
flutter run --profile
flutter build apk --release
```

### ۲. `--dart-define` (ساده‌ترین روش)
```bash
flutter run --dart-define=FLAVOR=dev
flutter build apk --dart-define=FLAVOR=prod
```
```dart
const flavor = String.fromEnvironment('FLAVOR', defaultValue: 'dev');
```

### ۳. Multiple Entry Points
```
lib/
  main.dart          # prod (default)
  main_dev.dart      # development
  main_staging.dart  # staging
```
```dart
// main_dev.dart
import 'app.dart';
void main() => runApp(App(flavor: AppFlavor.dev));
```
```bash
flutter run -t lib/main_dev.dart
```

### ۴. AppFlavor enum
```dart
enum AppFlavor { dev, staging, prod }

class FlavorConfig {
  final AppFlavor flavor;
  final String apiUrl;
  final bool enableLogging;
  const FlavorConfig({required this.flavor, required this.apiUrl, required this.enableLogging});
}
```

### ۵. Flavors در IDE
در VS Code `launch.json`:
```json
{
  "name": "Dev",
  "request": "launch",
  "type": "dart",
  "program": "lib/main_dev.dart"
}
```

## کد نمونه
`lib/main.dart` و `lib/flavor.dart` یک سیستم flavor کامل را نشان می‌دهد.

## خطاهای رایج
- فراموش کردن `--dart-define` در CI → flavor اشتباه
- Hard-coded secrets در flavor config
- عدم تست همهٔ flavorها قبل از release

## جمع‌بندی
Flavors به شما امکان deployment جداگانهٔ dev/staging/prod را می‌دهند. جلسه بعد: امضای اپ.
