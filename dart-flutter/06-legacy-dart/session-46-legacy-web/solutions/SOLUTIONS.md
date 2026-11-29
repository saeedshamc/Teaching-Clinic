# پاسخ تمرین‌های جلسه ۴۶

## آسان
```dart
// dart:html (old)
import 'dart:html' as html;
var el = html.querySelector('#app');
el?.text = 'Hello';

// package:web (new)
import 'package:web/web.dart' as web;
var el = web.document.querySelector('#app');
el?.textContent = 'Hello';
```

## متوسط
```dart
// Migration guide:
// 1. Replace dart:html with package:web/web.dart
// 2. Replace html. with web.
// 3. Replace .text with .textContent
// 4. Replace .classes with .classList
// 5. Replace .onEvent.listen() with .addEventListener()

// classList (new)
el?.classList.add('active');
el?.classList.remove('hidden');
el?.classList.toggle('visible');
```

## سخت
```yaml
# pubspec.yaml
dependencies:
  web: ^1.0.0
```

```dart
// Event handling
// dart:html
el?.onClick.listen((event) { ... });

// package:web
el?.addEventListener('click', (event) { ... });
```
