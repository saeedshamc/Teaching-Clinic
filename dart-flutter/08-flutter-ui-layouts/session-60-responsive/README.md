# جلسه ۶۰ — Responsive Design در Flutter

## اهداف یادگیری
- `MediaQuery` برای screen size
- `LayoutBuilder` برای adaptive layouts
- Breakpoints برای different screen sizes
- `OrientationBuilder` برای portrait/landscape
- `AspectRatio` و `FittedBox` برای scaling

## پیش‌نیازها
- جلسه‌های ۵۴–۵۹

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### MediaQuery
```dart
// دسترسی به screen info
final size = MediaQuery.of(context).size; // width, height
final padding = MediaQuery.of(context).padding; // safe area
final orientation = MediaQuery.of(context).orientation;
```

### LayoutBuilder
```dart
LayoutBuilder(
  builder: (context, constraints) {
    if (constraints.maxWidth > 600) {
      return WideLayout(); // tablet/desktop
    }
    return NarrowLayout(); // phone
  },
)
```

### Breakpoints
```dart
// Common breakpoints
const mobile = 600;    // < 600 = phone
const tablet = 900;    // 600-900 = tablet
const desktop = 1200;  // > 1200 = desktop

Widget buildResponsive(BuildContext context) {
  final width = MediaQuery.of(context).size.width;
  if (width < mobile) return MobileLayout();
  if (width < tablet) return TabletLayout();
  return DesktopLayout();
}
```

### OrientationBuilder
```dart
OrientationBuilder(
  builder: (context, orientation) {
    if (orientation == Orientation.portrait) {
      return PortraitLayout();
    }
    return LandscapeLayout();
  },
)
```

### AspectRatio و FittedBox
```dart
AspectRatio(
  aspectRatio: 16 / 9, // width/height
  child: VideoPlayer(),
)

FittedBox(
  fit: BoxFit.contain, // scale to fit
  child: Text('Very long text'),
)
```

## کد مهم

`lib/main.dart` — responsive layouts با breakpoints.

## خطاهای رایج
- `MediaQuery.of(context)` در build → rebuild overhead
- Breakpoints بدون testing → layout bugs
- `LayoutBuilder` بدون constraints check → overflow
- فراموش کردن safe area padding → content under notch

## جمع‌بندی
- `MediaQuery` برای screen info
- `LayoutBuilder` برای adaptive layouts
- Breakpoints برای different sizes
- `OrientationBuilder` برای portrait/landscape
- `AspectRatio`/`FittedBox` برای scaling

**جلسهٔ بعد:** CustomPaint و Drawing.
