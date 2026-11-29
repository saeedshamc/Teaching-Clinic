# جلسه ۵۸ — Material 3 و Theming در Flutter

## اهداف یادگیری
- Material 3 differences از Material 2
- `ColorScheme.fromSeed` برای dynamic theming
- `ThemeData` customization
- Dark mode با `ThemeMode`
- Component themes: Button, Card, InputDecoration
- `Theme.of(context)` برای دسترسی به theme

## پیش‌نیازها
- جلسات ۴۸–۵۷

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Material 3 vs Material 2
| Material 2 | Material 3 |
|---|---|
| `primarySwatch` | `ColorScheme.fromSeed` |
| `accentColor` | `secondary` در ColorScheme |
| Flat design | Dynamic color, rounded corners |
| `useMaterial3: false` | `useMaterial3: true` (default در Flutter 3.x) |

### ColorScheme.fromSeed
```dart
MaterialApp(
  theme: ThemeData(
    colorScheme: ColorScheme.fromSeed(
      seedColor: Colors.deepPurple,
      brightness: Brightness.light,
    ),
    useMaterial3: true,
  ),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(
      seedColor: Colors.deepPurple,
      brightness: Brightness.dark,
    ),
    useMaterial3: true,
  ),
  themeMode: ThemeMode.system, // یا light/dark
)
```

### ThemeData customization
```dart
ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
  useMaterial3: true,
  textTheme: TextTheme(
    headlineLarge: TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
    bodyMedium: TextStyle(fontSize: 16, height: 1.5),
  ),
  elevatedButtonTheme: ElevatedButtonThemeData(
    style: ElevatedButton.styleFrom(
      padding: EdgeInsets.symmetric(horizontal: 24, vertical: 12),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    ),
  ),
  cardTheme: CardThemeData(
    elevation: 2,
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
  ),
  inputDecorationTheme: InputDecorationTheme(
    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
    filled: true,
  ),
)
```

### Theme.of(context)
```dart
// دسترسی به theme در widget
final theme = Theme.of(context);
final colorScheme = theme.colorScheme;

Text('Hello', style: TextStyle(color: colorScheme.primary));
Container(color: colorScheme.surface);
```

### Dark mode
```dart
// Automatic با ThemeMode.system
MaterialApp(
  theme: lightTheme,
  darkTheme: darkTheme,
  themeMode: ThemeMode.system,
)

// Manual toggle
var _isDark = false;
MaterialApp(
  theme: _isDark ? darkTheme : lightTheme,
  // بدون darkTheme — فقط یکی
)
```

### Component themes
```dart
// AppBar
appBarTheme: AppBarTheme(
  backgroundColor: colorScheme.surface,
  foregroundColor: colorScheme.onSurface,
  elevation: 0,
)

// BottomNavigationBar
bottomNavigationBarTheme: BottomNavigationBarThemeData(
  selectedItemColor: colorScheme.primary,
  unselectedItemColor: colorScheme.onSurface.withOpacity(0.6),
)
```

## کد مهم

`lib/main.dart` — light/dark themes + component customization + theme toggle.

## خطاهای رایج
- `useMaterial3: false` در Flutter 3.x → warnings
- `primarySwatch` به‌جای `ColorScheme` → deprecated
- فراموش کردن `darkTheme` → dark mode کار نمی‌کند
- `Theme.of(context)` در constructor → context در دسترس نیست

## جمع‌بندی
- Material 3 = ColorScheme.fromSeed + component themes
- `useMaterial3: true` برای modern look
- `Theme.of(context)` برای runtime theme access
- Dark mode با `darkTheme` + `themeMode`
- Component themes برای consistent styling

**جلسهٔ بعد:** Cupertino و Adaptive widgets.
