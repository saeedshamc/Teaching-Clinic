# پاسخ تمرین‌های جلسه ۷۷

## آسان
```dart
_rotation = Tween<double>(begin: 0, end: 2 * math.pi).animate(
  CurvedAnimation(parent: _controller, curve: Curves.linear),
);

Transform.rotate(angle: _rotation.value, child: ...)
```

## متوسط
```dart
_slide = Tween<Offset>(begin: Offset(-1, 0), end: Offset.zero).animate(
  CurvedAnimation(parent: _controller, curve: Interval(0.5, 1.0)),
);

SlideTransition(position: _slide, child: ...)

_color = ColorTween(begin: Colors.blue, end: Colors.red).animate(
  CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
);
```

## سخت
```dart
// Multiple intervals
_scale = Tween<double>(begin: 0.5, end: 1.5).animate(
  CurvedAnimation(parent: _controller, curve: Interval(0.0, 0.5)),
);
_slide = Tween<Offset>(begin: Offset(-1, 0), end: Offset.zero).animate(
  CurvedAnimation(parent: _controller, curve: Interval(0.5, 1.0)),
);

// Custom AnimatedWidget
class MyAnim extends AnimatedWidget {
  MyAnim({required Animation<double> animation}) : super(listenable: animation);
  @override
  Widget build(BuildContext context) {
    final value = (listenable as Animation<double>).value;
    return Transform.scale(scale: value, child: ...);
  }
}
```
