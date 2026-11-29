# جلسه ۱۴۰ — Adaptive UI

## اهداف یادگیری
- Responsive design با breakpoints
- Adaptive widgets (Cupertino vs Material)
- Orientation و size detection
- LayoutBuilder و MediaQuery
- Accessibility در adaptive UI

## پیش‌نیازها
- جلسه ۶۰ (Responsive Design)
- جلسه ۵۹ (Cupertino)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. Breakpoints
```dart
class Breakpoints {
  static const double mobile = 600;
  static const double tablet = 900;
  static const double desktop = 1200;
}

enum ScreenSize { mobile, tablet, desktop }

ScreenSize getScreenSize(BuildContext context) {
  final width = MediaQuery.of(context).size.width;
  if (width < Breakpoints.mobile) return ScreenSize.mobile;
  if (width < Breakpoints.tablet) return ScreenSize.tablet;
  return ScreenSize.desktop;
}
```

### ۲. Adaptive Layout
```dart
Widget buildAdaptive(BuildContext context) {
  final size = getScreenSize(context);
  switch (size) {
    case ScreenSize.mobile:
      return MobileLayout();
    case ScreenSize.tablet:
      return TabletLayout();
    case ScreenSize.desktop:
      return DesktopLayout();
  }
}
```

### ۳. LayoutBuilder
```dart
LayoutBuilder(
  builder: (context, constraints) {
    if (constraints.maxWidth > 600) {
      return Row(children: [Sidebar(), Content()]);
    }
    return Column(children: [AppBar(), Content()]);
  },
)
```

### ۴. Adaptive Widgets
```dart
Widget buildAdaptiveButton(BuildContext context, VoidCallback onPressed) {
  if (Theme.of(context).platform == TargetPlatform.iOS) {
    return CupertinoButton(onPressed: onPressed, child: Text('Click'));
  }
  return ElevatedButton(onPressed: onPressed, child: Text('Click'));
}
```

## کد نمونه
`lib/main.dart` یک dashboard با adaptive layout است که بر اساس screen size تغییر می‌کند.

## خطاهای رایج
- استفاده از `MediaQuery` به‌جای `LayoutBuilder` برای constraints محلی
- عدم در نظر گرفتن orientation changes
- Hard-coded dimensions

## جمع‌بندی
Adaptive UI اپ را روی همهٔ دستگاه‌ها و orientation ها بهینه می‌کند. جلسه بعد: capstone.
