# پاسخ تمرین‌های جلسه ۸۰

## آسان
```dart
// Unit toggle
IconButton(
  icon: Icon(_isCelsius ? Icons.thermostat : Icons.ac_unit),
  onPressed: () => setState(() => _isCelsius = !_isCelsius),
)

// Refresh
RefreshIndicator(onRefresh: _refresh, child: ListView(...))
```

## متوسط
```dart
// Expand
AnimatedCrossFade(
  firstChild: SizedBox.shrink(),
  secondChild: DetailsSection(),
  crossFadeState: _expanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
  duration: Duration(milliseconds: 400),
)

// Staggered
TweenAnimationBuilder(
  tween: Tween(begin: 0, end: 1),
  duration: Duration(milliseconds: 300 + (index * 80)),
  builder: (context, value, child) => Opacity(opacity: value, child: child),
)
```

## سخت
```dart
// Custom transition
PageRouteBuilder(
  pageBuilder: (_, __, ___) => Page(),
  transitionsBuilder: (_, animation, __, child) =>
    FadeTransition(opacity: animation, child: child),
)

// Skeleton shimmer
class Shimmer extends StatefulWidget { ... }
// or use shimmer package
```
