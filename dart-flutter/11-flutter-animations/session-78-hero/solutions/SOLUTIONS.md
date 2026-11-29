# پاسخ تمرین‌های جلسه ۷۸

## آسان
```dart
// List
Hero(tag: 'product-1', child: Image.network(url))

// Detail
Hero(tag: 'product-1', child: Image.network(url))

// Custom transition
Navigator.push(
  context,
  PageRouteBuilder(
    pageBuilder: (_, __, ___) => DetailPage(),
    transitionsBuilder: (_, animation, __, child) =>
      FadeTransition(opacity: animation, child: child),
    transitionDuration: Duration(milliseconds: 300),
  ),
)
```

## متوسط
```dart
// Slide
transitionsBuilder: (_, animation, __, child) {
  final offset = Tween<Offset>(begin: Offset(1, 0), end: Offset.zero)
    .animate(CurvedAnimation(parent: animation, curve: Curves.easeOut));
  return SlideTransition(position: offset, child: child);
}

// Scale
transitionsBuilder: (_, animation, __, child) {
  final scale = Tween<double>(begin: 0.8, end: 1.0)
    .animate(CurvedAnimation(parent: animation, curve: Curves.easeOut));
  return ScaleTransition(scale: scale, child: child);
}
```

## سخت
```dart
// Complex Hero
Hero(
  tag: 'product-card',
  child: Card(child: Column(children: [Image, Text, Button])),
)

// HeroMode
HeroMode(enabled: false, child: ...) // disable for nested nav
```
