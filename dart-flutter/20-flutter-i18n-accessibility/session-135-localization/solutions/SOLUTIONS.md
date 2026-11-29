# پاسخ تمرین‌های جلسه ۱۳۵

## آسان

### ۱. gen-l10n
```bash
flutter pub get
flutter gen-l10n
# فایل‌های generated در lib/l10n/ یا .dart_tool/flutter_gen/ ساخته می‌شوند
```

### ۲. Add greeting key
```json
// app_en.arb
"greeting": "Hello!"

// app_fa.arb
"greeting": "سلام!"
```

## متوسط

### ۳. AppLocalizations
```dart
import 'package:flutter_gen/gen_l10n/app_localizations.dart';

// در build:
final l10n = AppLocalizations.of(context);
Text(l10n.welcomeMessage('Ali'));
Text(l10n.settings);
```

### ۴. LocaleController
```dart
class LocaleController extends ChangeNotifier {
  Locale _locale = const Locale('en');
  Locale get locale => _locale;
  void setLocale(Locale locale) {
    _locale = locale;
    notifyListeners();
  }
}

// در MaterialApp:
locale: localeController.locale,
```

## سخت

### ۵. Pluralization
```json
"itemsCount": "{count, plural, =0{No items} =1{1 item} other{{count} items}}"
```
```dart
Text(l10n.itemsCount(5)); // "5 items"
Text(l10n.itemsCount(1)); // "1 item"
Text(l10n.itemsCount(0)); // "No items"
```

### ۶. Date formatting
```dart
import 'package:intl/intl.dart';

final date = DateTime.now();
final formatted = DateFormat.yMMMd('fa').format(date); // Persian date
final formattedEn = DateFormat.yMMMd('en').format(date); // English date
```

### ۷. RTL test
```dart
Directionality(
  textDirection: isFa ? TextDirection.rtl : TextDirection.ltr,
  child: MyWidget(),
)
```
