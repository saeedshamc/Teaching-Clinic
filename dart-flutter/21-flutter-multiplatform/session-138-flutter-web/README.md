# جلسه ۱۳۸ — Flutter Web

## اهداف یادگیری
- ساخت و اجرای اپ Flutter روی Web
- `kIsWeb` و `defaultTargetPlatform` برای platform detection
- محدودیت‌های Web (بدون dart:io)
- `--web-renderer` و build modes
- Embedding و URL strategy

## پیش‌نیازها
- جلسه ۵۳ (اولین اپ Flutter)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. ساخت پروژهٔ Web
```bash
flutter create .   # web/ folder به‌صورت خودکار ساخته می‌شود
flutter run -d chrome
```

### ۲. Platform Detection
```dart
import 'package:flutter/foundation.dart';

if (kIsWeb) { /* web-specific */ }
if (defaultTargetPlatform == TargetPlatform.android) { ... }
```

⚠️ `dart:io` روی Web کار نمی‌کند — برای file/HTTP از `package:web` یا `http` استفاده کنید.

### ۳. Build Modes
```bash
flutter build web --release        # production
flutter build web --web-renderer canvaskit
flutter build web --web-renderer html   # legacy (deprecated)
```

### ۴. URL Strategy
```dart
import 'package:flutter_web_plugins/url_strategy.dart';
void main() {
  usePathUrlStrategy();  // حذف # از URL
  runApp(MyApp());
}
```

### ۵. Conditional Imports
برای کد platform-specific:
```
lib/
  api_stub.dart        // throws UnsupportedError
  api_io.dart          # dart:io implementation
  api_web.dart         // package:web implementation
  api.dart             // export conditional
```

## کد نمونه
`lib/main.dart` یک dashboard ساده است که روی همهٔ پلتفرم‌ها کار می‌کند و از `kIsWeb` برای نمایش بنر Web استفاده می‌کند.

## خطاهای رایج
- استفاده از `dart:io` → کامپایل fail روی Web
- `File`/`Directory` → `package:web` یا conditional imports
- `print()` → روی Web در DevTools console می‌رود

## جمع‌بندی
Flutter Web برای اپ‌های dashboard و prototype عالی است اما برای SEO-heavy sites مناسب نیست. جلسه بعد: دسکتاپ.
