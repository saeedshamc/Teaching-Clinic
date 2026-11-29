# پاسخ تمرین‌های جلسه ۶۰

## آسان
```dart
final size = MediaQuery.of(context).size;
print('Width: ${size.width}, Height: ${size.height}');

LayoutBuilder(
  builder: (context, constraints) {
    if (constraints.maxWidth > 600) return WideLayout();
    return NarrowLayout();
  },
)
```

## متوسط
```dart
// 3 layouts
if (width < 600) return MobileLayout();
if (width < 900) return TabletLayout();
return DesktopLayout();

// Orientation
OrientationBuilder(
  builder: (context, orientation) {
    if (orientation == Orientation.landscape) return LandscapeLayout();
    return PortraitLayout();
  },
)
```

## سخت
```dart
// AspectRatio
AspectRatio(
  aspectRatio: 16 / 9,
  child: VideoPlayer(),
)

// FittedBox
FittedBox(
  fit: BoxFit.contain,
  child: Text('Very long text that needs scaling'),
)
```
