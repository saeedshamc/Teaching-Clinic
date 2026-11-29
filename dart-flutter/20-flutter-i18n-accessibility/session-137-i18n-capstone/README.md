# جلسه ۱۳۷ — پروژهٔ capstone: i18n و Accessibility

## اهداف یادگیری
- اپ کامل با localization (en/fa) + RTL
- Semantics برای همهٔ widgetهای تعاملی
- Accessibility testing
- Date/number formatting با intl

## پیش‌نیازها
- جلسات ۱۳۵–۱۳۶

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Task Manager** بسازید که:

### Features
1. Localization با `flutter_localizations` + ARB files (en, fa)
2. RTL layout برای فارسی
3. `Semantics` برای همهٔ buttons, inputs, lists
4. `EdgeInsetsDirectional` برای directional spacing
5. Date formatting با `intl` (Persian calendar برای fa)
6. Accessibility tests با `tester.getSemantics`
7. دکمهٔ toggle زبان در AppBar

### ساختار
```
lib/
  main.dart
  l10n/
    app_en.arb
    app_fa.arb
  pages/
    task_list_page.dart
    task_detail_page.dart
  widgets/
    task_card.dart
    task_form.dart
test/
  widget_test.dart
  accessibility_test.dart
```

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## Deliverables
- اپ با en/fa toggle
- `flutter analyze` بدون خطا
- Accessibility tests pass
- README با توضیح i18n strategy

**جلسه بعد:** جلسه ۱۳۸ — Flutter Web.
