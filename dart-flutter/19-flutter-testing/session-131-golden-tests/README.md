# جلسه ۱۳۱ — Golden Tests

## اهداف یادگیری
- `matchesGoldenFile` برای UI snapshot testing
- ایجاد و update golden files
- تست کردن widget در حالت‌های مختلف
- Managing golden files در CI
- `--update-goldens` flag

## پیش‌نیازها
- جلسه ۱۲۹ (Widget Tests)

## مدت زمان پیشنهادی
۴۰ دقیقه

## درس

### Golden Test چیست؟
تصویر (screenshot) از widget را با نسخهٔ مرجع مقایسه می‌کند — اگر pixel عوض شود، تست fail می‌شود.

### Basic Golden Test
```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('button golden test', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: ElevatedButton(
              onPressed: () {},
              child: const Text('Click Me'),
            ),
          ),
        ),
      ),
    );

    await expectLater(
      find.byType(ElevatedButton),
      matchesGoldenFile('goldens/button.png'),
    );
  });
}
```

### اجرا و Update
```bash
# ایجاد golden files
flutter test --update-goldens

# اجرای عادی
flutter test
```

### تست چندین حالت
```dart
testWidgets('button states', (tester) async {
  // Default
  await tester.pumpWidget(ButtonWidget(state: ButtonState.default_));
  await expectLater(find.byType(ButtonWidget),
    matchesGoldenFile('goldens/button_default.png'));

  // Loading
  await tester.pumpWidget(ButtonWidget(state: ButtonState.loading));
  await expectLater(find.byType(ButtonWidget),
    matchesGoldenFile('goldens/button_loading.png'));

  // Disabled
  await tester.pumpWidget(ButtonWidget(state: ButtonState.disabled));
  await expectLater(find.byType(ButtonWidget),
    matchesGoldenFile('goldens/button_disabled.png'));
});
```

### Golden در CI
```yaml
# GitHub Actions
- name: Run tests
  run: flutter test --update-goldens  # یا بدون flag برای strict
```

### Managing Golden Files
```
test/
  goldens/
    button_default.png
    button_loading.png
    button_disabled.png
    card.png
    list_item.png
```

### Tips
- Golden files را در git commit کنید
- `--update-goldens` را فقط وقتی UI عمداً تغییر کرد استفاده کنید
- برای complex widgets، `find.byType` به‌جای کل صفحه
- `tester.binding.setSurfaceSize` برای اندازه‌های مختلف

## خطاهای رایج
- فراموش کردن commit کردن golden files
- `--update-goldens` بدون بررسی → golden files اشتباه update می‌شوند
- تست کردن کل صفحه → fragile، بهتر است widget-specific
- pixel differences به‌خاطر anti-aliasing → `matchesGoldenFile` دقیق است

## کد این جلسه
`lib/main.dart` یک app با چند widget + `test/golden_test.dart` golden tests.

## جمع‌بندی
- `matchesGoldenFile` برای UI snapshot
- `--update-goldens` برای ایجاد/به‌روزرسانی
- Golden files را commit کنید
- Widget-specific به‌جای full page

**جلسه بعد:** جلسه ۱۳۲ — Mocking با mocktail.
