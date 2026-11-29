# پاسخ تمرین‌های جلسه ۷۱

## آسان
```dart
Navigator.push(
  context,
  MaterialPageRoute(builder: (_) => DetailPage(item: item)),
);
final result = await Navigator.push<String>(...);
Navigator.pop(context, 'result');
```

## متوسط
```dart
// Named routes with args
onGenerateRoute: (settings) {
  if (settings.name == '/detail') {
    final item = settings.arguments as Item;
    return MaterialPageRoute(builder: (_) => DetailPage(item: item));
  }
}

// Nested Navigator
Navigator(
  onGenerateRoute: (settings) => MaterialPageRoute(builder: (_) => TabPage()),
)
```

## سخت
```dart
// PopScope
PopScope(
  canPop: false,
  onPopInvokedWithResult: (didPop, result) {
    if (didPop) return;
    showDialog(...);
  },
  child: ...,
)

// Custom PageRoute
class SlideRoute extends PageRouteBuilder {
  SlideRoute({required Widget page}) : super(
    pageBuilder: (_, __, ___) => page,
    transitionsBuilder: (_, animation, __, child) =>
      SlideTransition(position: Tween(begin: Offset(1,0), end: Offset.zero).animate(animation), child: child),
  );
}
```
