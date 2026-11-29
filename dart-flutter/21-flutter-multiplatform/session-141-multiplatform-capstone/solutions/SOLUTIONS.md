# پاسخ تمرین‌های جلسه ۱۴۱

## آسان

### ۱. SettingsScreen
```dart
class SettingsScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ListView(children: [
      SwitchListTile(title: Text('Dark Mode'), value: isDark, onChanged: ...),
      ListTile(title: Text('Language'), trailing: Text('EN')),
    ]);
  }
}
```

### ۲. ProfileScreen
```dart
class ProfileScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(children: [
      CircleAvatar(radius: 50, child: Icon(Icons.person, size: 50)),
      Text('User Name'),
      Text('user@example.com'),
    ]);
  }
}
```

## متوسط

### ۳. Conditional imports
`lib/file_helper.dart`:
```dart
export 'file_helper_stub.dart'
    if (dart.library.io) 'file_helper_io.dart'
    if (dart.library.html) 'file_helper_web.dart';
```

### ۴. Tablet test
```dart
testWidgets('tablet layout', (tester) async {
  tester.binding.setSurfaceSize(const Size(800, 600));
  await tester.pumpWidget(const MultiPlatformApp());
  await tester.pumpAndSettle();
  expect(find.byType(NavigationRail), findsNothing);
  tester.binding.setSurfaceSize(null);
});
```

## سخت

### ۵. Window management
```dart
import 'package:window_manager/window_manager.dart';
await windowManager.ensureInitialized();
WindowOptions windowOptions = const WindowOptions(size: Size(1200, 800));
windowManager.waitUntilReadyToShow(windowOptions, () async {
  await windowManager.show();
});
```

### ۶. URL strategy
```dart
import 'package:flutter_web_plugins/url_strategy.dart';
void main() {
  usePathUrlStrategy();
  runApp(const MultiPlatformApp());
}
```
