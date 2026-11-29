# پاسخ تمرین‌های جلسه ۵۸

## آسان
```dart
MaterialApp(
  theme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.red),
    useMaterial3: true,
  ),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.red, brightness: Brightness.dark),
    useMaterial3: true,
  ),
  themeMode: ThemeMode.system,
)
```

## متوسط
```dart
ThemeData(
  elevatedButtonTheme: ElevatedButtonThemeData(
    style: ElevatedButton.styleFrom(borderRadius: BorderRadius.circular(20)),
  ),
  cardTheme: CardThemeData(elevation: 4),
  inputDecorationTheme: InputDecorationTheme(filled: true),
)
```

## سخت
```dart
// Dynamic theming
var _seedColor = Colors.blue;
MaterialApp(
  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: _seedColor)),
  home: SettingsPage(onColorChanged: (c) => setState(() => _seedColor = c)),
)

// Theme access
final theme = Theme.of(context);
Text('Hi', style: TextStyle(color: theme.colorScheme.primary));
```
