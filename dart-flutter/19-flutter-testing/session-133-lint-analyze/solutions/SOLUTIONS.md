# پاسخ تمرین‌های جلسه ۱۳۳

## آسان

### ۱. dart analyze
```bash
dart analyze
# یا
flutter analyze
```
خروجی: لیست issues با severity (error, warning, info)

### ۲. prefer_single_quotes
```yaml
# analysis_options.yaml
linter:
  rules:
    prefer_single_quotes: true
```

## متوسط

### ۳. dart fix
```bash
dart fix --dry-run   # ببینید چه چیزی fix می‌شود
dart fix --apply     # اعمال کنید
```

### ۴. avoid_print
```yaml
linter:
  rules:
    avoid_print: true
```
```dart
// Before
print('Debug: $value');

// After
import 'package:flutter/foundation.dart';
debugPrint('Debug: $value');
```

## سخت

### ۵. Custom lint rule
```yaml
# analysis_options.yaml
linter:
  rules:
    # این rule built-in نیست — باید plugin بنویسید
    # یا از existing rules استفاده کنید
    prefer_final_fields: true
    prefer_final_locals: true
```
برای custom rules واقعی باید `custom_lint` package استفاده کنید.

### ۶. CI
```yaml
# GitHub Actions
- name: Analyze
  run: flutter analyze --fatal-infos
```

### ۷. directives_ordering
```yaml
linter:
  rules:
    directives_ordering: true
```
```dart
// Correct order:
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:my_app/models.dart';
```
