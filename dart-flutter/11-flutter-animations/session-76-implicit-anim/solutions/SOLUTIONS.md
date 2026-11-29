# پاسخ تمرین‌های جلسه ۷۶

## آسان
```dart
AnimatedContainer(
  duration: Duration(milliseconds: 300),
  width: _expanded ? 200 : 100,
  height: _expanded ? 200 : 100,
  color: _expanded ? Colors.blue : Colors.grey,
  child: ...,
)

AnimatedOpacity(
  opacity: _visible ? 1.0 : 0.0,
  duration: Duration(milliseconds: 500),
  child: ...,
)
```

## متوسط
```dart
AnimatedSwitcher(
  duration: Duration(milliseconds: 300),
  child: _loading
    ? CircularProgressIndicator(key: ValueKey('loading'))
    : Text('Done', key: ValueKey('done')),
)

AnimatedCrossFade(
  firstChild: Text('Show'),
  secondChild: Text('Hide'),
  crossFadeState: _show ? CrossFadeState.showSecond : CrossFadeState.showFirst,
  duration: Duration(milliseconds: 300),
)
```

## سخت
```dart
AnimatedSize(
  duration: Duration(milliseconds: 300),
  child: _expanded ? BigWidget() : SmallWidget(),
)

class CustomAnim extends AnimatedWidget {
  CustomAnim({required Animation<double> animation}) : super(listenable: animation);
  @override
  Widget build(BuildContext context) {
    final value = (listenable as Animation<double>).value;
    return Transform.scale(scale: value, child: ...);
  }
}
```
