# پاسخ تمرین‌های جلسه ۱۴۰

## آسان

### ۱. LayoutBuilder
```dart
LayoutBuilder(
  builder: (context, constraints) {
    final width = constraints.maxWidth;
    if (width < 600) return MobileLayout();
    if (width < 900) return TabletLayout();
    return DesktopLayout();
  },
)
```

### ۲. Orientation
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

## متوسط

### ۳. Navigation adaptive
```dart
Widget buildNavigation(BuildContext context) {
  final size = getScreenSize(context);
  if (size == ScreenSize.mobile) {
    return NavigationBar(destinations: [...]);
  }
  return NavigationRail(destinations: [...]);
}
```

### ۴. MediaQuery
```dart
final textScale = MediaQuery.of(context).textScaler;
final padding = MediaQuery.of(context).padding;
```

## سخت

### ۵. Responsive test
```dart
testWidgets('mobile layout', (tester) async {
  tester.binding.setSurfaceSize(const Size(400, 800));
  await tester.pumpWidget(const AdaptiveApp());
  expect(find.text('Mobile'), findsOneWidget);
});
```

### ۶. SliverGrid adaptive
```dart
SliverGrid(
  gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
    maxCrossAxisExtent: 200,
    childAspectRatio: 1,
  ),
  delegate: SliverChildBuilderDelegate(...),
)
```
