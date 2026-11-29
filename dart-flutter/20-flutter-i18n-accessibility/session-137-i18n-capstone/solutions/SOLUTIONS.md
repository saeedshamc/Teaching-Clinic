# پاسخ تمرین‌های جلسه ۱۳۷

## آسان

### ۱. copyWith
```dart
Task copyWith({String? title, bool? completed}) => Task(
  id: id, title: title ?? this.title,
  completed: completed ?? this.completed, createdAt: createdAt,
);
```

### ۲. Relative dates
```dart
String _relativeDate(DateTime date, bool isFa) {
  final now = DateTime.now();
  final diff = now.difference(date).inDays;
  if (diff == 0) return isFa ? 'امروز' : 'Today';
  if (diff == 1) return isFa ? 'دیروز' : 'Yesterday';
  return DateFormat.yMMMd(isFa ? 'fa' : 'en').format(date);
}
```

## متوسط

### ۳. AddTaskPage
```dart
// Form با TextField + validation
// onSubmitted → Navigator.pop با Task جدید
```

### ۴. gen-l10n
```bash
flutter gen-l10n
# import 'package:flutter_gen/gen_l10n/app_localizations.dart';
```

## سخت

### ۵. Accessibility test
```dart
testWidgets('task has semantic label', (tester) async {
  await tester.pumpWidget(const TaskManagerApp());
  await tester.pumpAndSettle();
  final semantics = tester.getSemantics(find.byType(Semantics).first);
  expect(semantics.label, isNotEmpty);
});
```

### ۶. Dark mode + RTL
```dart
theme: ThemeData.dark(),
locale: Locale('fa'),
// Directionality خودکار از locale
```

### ۷. Persian calendar
```dart
// pubspec.yaml: shamsi_date: ^1.x
import 'package:shamsi_date/shamsi_date.dart';
final jalali = date.toJalali();
final formatted = '${jalali.year}/${jalali.month}/${jalali.day}';
```
