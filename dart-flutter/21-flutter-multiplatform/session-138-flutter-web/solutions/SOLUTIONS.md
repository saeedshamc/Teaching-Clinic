# پاسخ تمرین‌های جلسه ۱۳۸

## آسان

### ۱. usePathUrlStrategy
```dart
import 'package:flutter_web_plugins/url_strategy.dart';
void main() {
  usePathUrlStrategy();
  runApp(const WebApp());
}
```
`flutter run -d chrome` را اجرا کنید — URL بدون `#` خواهد بود.

### ۲. بنر Web
```dart
if (kIsWeb)
  const Chip(label: Text('Running on Web')),
```

## متوسط

### ۳. Conditional imports
`lib/api.dart`:
```dart
export 'api_stub.dart'
    if (dart.library.io) 'api_io.dart'
    if (dart.library.html) 'api_web.dart';
```

### ۴. Build web
```bash
flutter build web
# خروجی در build/web/
python -m http.server -d build/web 8080
```

## سخت

### ۵. URL strategy
- Hash (default): `app.com/#/path` — کار می‌کند بدون server config
- Path: `app.com/path` — نیازمند server rewrite به index.html

### ۶. PWA manifest
در `web/manifest.json` تنظیمات `name`, `short_name`, `icons`, `start_url` را اضافه کنید.
