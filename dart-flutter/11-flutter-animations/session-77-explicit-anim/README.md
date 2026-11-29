# جلسه ۷۷ — AnimationController (Explicit Animations)

## اهداف یادگیری
- AnimationController setup
- SingleTickerProviderStateMixin
- vsync و Ticker
- CurvedAnimation و Tween
- Animation&lt;double&gt; و Animation&lt;T&gt;
- addStatusListener برای repeat/reverse
- Multiple animations با Interval
- dispose کردن controller

## پیش‌نیازها
- جلسه ۷۶ (Implicit)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### AnimationController — پایه
```dart
late final AnimationController _controller;
late final Animation<double> _animation;

@override
void initState() {
  super.initState();
  _controller = AnimationController(
    vsync: this,
    duration: Duration(seconds: 2),
  );
  _animation = CurvedAnimation(parent: _controller, curve: Curves.easeInOut);
}

@override
void dispose() {
  _controller.dispose();
  super.dispose();
}
```

### Tween — value range
```dart
_animation = Tween<double>(begin: 0, end: 1).animate(_controller);
// یا
_scaleAnimation = Tween<double>(begin: 0.5, end: 1.5).animate(
  CurvedAnimation(parent: _controller, curve: Interval(0.0, 0.5)),
);
```

### Repeat و Reverse
```dart
_controller.repeat(reverse: true); // loop
_controller.forward(); // one-time
_controller.reverse(); // backward
_controller.stop();
```

## کد مهم

`lib/main.dart` — دموی rotation, scale, slide با controller.

## خطاهای رایج
- `AnimationController` را dispose نکردن → memory leak
- `vsync: this` بدون `SingleTickerProviderStateMixin` → error
- `forward()` بدون `setState` → animation کار می‌کند ولی UI update نمی‌شود (نیاز به AnimatedBuilder)

## جمع‌بندی
AnimationController برای complex animations است — Tween + CurvedAnimation + Interval.

**جلسهٔ بعد:** Hero و Transitions.
