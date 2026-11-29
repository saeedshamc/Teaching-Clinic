# پاسخ تمرین‌های جلسه ۱۴۲

## آسان

### ۱. Entry points
```dart
// lib/main_dev.dart
import 'app.dart';
import 'flavor.dart';
void main() => runApp(App(config: FlavorConfig.dev));
```

### ۲. dart-define
```bash
flutter run --dart-define=API_URL=https://api-dev.example.com
```
```dart
const apiUrl = String.fromEnvironment('API_URL');
```

## متوسط

### ۳. dotenv/envied
```yaml
dependencies:
  envied: ^0.5.0
  flutter_dotenv: ^5.1.0
```
```dart
@Envied(path: '.env.dev')
abstract class Env {
  @EnviedField(varName: 'API_URL')
  static const String apiUrl = _Env.apiUrl;
}
```

### ۴. launch.json
```json
{
  "version": "0.2.0",
  "configurations": [
    {"name": "Dev", "program": "lib/main_dev.dart", "flutterMode": "debug"},
    {"name": "Prod", "program": "lib/main_prod.dart", "flutterMode": "release"}
  ]
}
```

## سخت

### ۵. Flavor icons
```bash
flutter pub add flutter_launcher_icons
# flutter_launcher_icons-dev.yaml, -prod.yaml
```

### ۶. CI
```yaml
strategy:
  matrix:
    flavor: [dev, staging, prod]
steps:
  - run: flutter build apk --dart-define=FLAVOR=${{ matrix.flavor }}
```
