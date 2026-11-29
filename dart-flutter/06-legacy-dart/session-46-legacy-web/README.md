# جلسه ۴۶ — Legacy Dart: `dart:html` به `package:web`

## اهداف یادگیری
- `dart:html` چیست و چرا منسوخ شده
- `package:web` جایگزین مدرن
- Migration از `dart:html` به `package:web`
- تفاوت API ها

## پیش‌نیازها
- جلسات Flutter basics (فاز ۴)
- آشنایی با DOM

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### dart:html — Legacy
`dart:html` کتابخانهٔ قدیمی برای web بود — در Dart 3 به `package:web` migrate شد.

### چرا منسوخ شد؟
- Type safety ضعیف‌تر
- وابستگی به dart2js
- API قدیمی و ناقص
- `package:web` بر اساس Web IDL استاندارد است

### Migration examples
```dart
// قدیمی — dart:html
import 'dart:html' as html;

var element = html.querySelector('#app');
element?.text = 'Hello';
html.window.alert('Hi');

// جدید — package:web
import 'package:web/web.dart' as web;

var element = web.document.querySelector('#app');
element?.textContent = 'Hello';
web.window.alert('Hi');
```

### Key differences
| `dart:html` | `package:web` |
|---|---|
| `html.` prefix | `web.` prefix |
| `text` | `textContent` |
| `classes` | `classList` |
| `window.` | `web.window.` |
| Non-nullable types | Nullable types (correct) |

### pubspec
```yaml
dependencies:
  web: ^1.0.0
```

## کد مهم

`src/main.dart` — مثال‌های dart:html و package:web (به‌صورت کامنت برای dart:html).

## خطاهای رایج
- `dart:html` در Flutter web → deprecation warning
- `text` vs `textContent` — different properties
- `window.` بدون `web.` prefix
- Import اشتباه: `package:web/web.dart` not `dart:html`

## جمع‌بندی
- `dart:html` منسوخ — از `package:web` استفاده کنید
- API مشابه اما type-safe‌تر
- Migration ساده: rename imports و properties
- `package:web` در Flutter web projects

**جلسهٔ بعد:** Capstone Modern Dart.
