# جلسه ۱۳۳ — Lint و dart analyze

## اهداف یادگیری
- `analysis_options.yaml` و `flutter_lints`
- `dart analyze` و `flutter analyze`
- `dart fix` برای auto-fix
- Custom lint rules
- CI integration برای lint

## پیش‌نیازها
- آشنایی با Dart/Flutter

## مدت زمان پیشنهادی
۴۰ دقیقه

## درس

### analysis_options.yaml
```yaml
include: package:flutter_lints/flutter.yaml

analyzer:
  errors:
    missing_required_param: error
  exclude:
    - "**/*.g.dart"

linter:
  rules:
    prefer_single_quotes: true
    avoid_print: true
```

### دستورات
```bash
dart analyze          # تحلیل کد
dart analyze --fatal-infos  # fail روی info هم
dart fix --apply      # auto-fix issues
dart format           # format code
flutter analyze       # برای Flutter projects
```

### Lint Levels
```yaml
analyzer:
  errors:
    dead_code: error          # error — build fail
    unused_import: warning    # warning — visible but not fail
    prefer_single_quotes: info # info — suggestion only
```

### dart fix
```bash
# See what can be fixed
dart fix --dry-run

# Apply fixes
dart fix --apply
```

### Custom Rules
```yaml
linter:
  rules:
    # Style
    prefer_single_quotes: true
    always_declare_return_types: true
    
    # Correctness
    avoid_print: true
    avoid_empty_else: true
    
    # Performance
    prefer_const_constructors: true
    prefer_const_literals_to_create_immutables: true
    
    # Readability
    sort_child_properties_last: true
    use_key_in_widget_constructors: true
```

### flutter_lints vs lints
- `flutter_lints` — برای Flutter projects (شامل widget rules)
- `lints` — برای Dart-only projects

### CI Integration
```yaml
# GitHub Actions
- name: Analyze
  run: flutter analyze --fatal-infos
- name: Test
  run: flutter test
```

## خطاهای رایج
- `print` در production → `avoid_print` lint
- فراموش کردن `const` → `prefer_const_constructors`
- `dynamic` بدون دلیل → `avoid_annotating_with_dynamic`
- import order اشتباه → `directives_ordering`

## کد این جلسه
`lib/main.dart` یک app با کد تمیز + `analysis_options.yaml` با custom rules.

## جمع‌بندی
- `flutter_lints` برای Flutter projects
- `dart analyze` و `flutter analyze` برای check
- `dart fix` برای auto-fix
- Custom rules در `analysis_options.yaml`
- CI باید `flutter analyze --fatal-infos` را اجرا کند

**جلسه بعد:** جلسه ۱۳۴ — پروژهٔ Testing capstone.
