# جلسه ۷۶ — Implicit Animations

## اهداف یادگیری
- AnimatedContainer و properties
- AnimatedOpacity, AnimatedSize, AnimatedPadding
- AnimatedSwitcher برای widget transitions
- AnimatedCrossFade
- AnimatedDefaultTextStyle
- Curves و duration
- Implicit vs Explicit animations

## پیش‌نیازها
- جلسه‌های ۴۸–۷۵

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### Implicit Animations — خودکار
```dart
AnimatedContainer(
  duration: Duration(milliseconds: 300),
  curve: Curves.easeInOut,
  width: _expanded ? 200 : 100,
  height: _expanded ? 200 : 100,
  color: _expanded ? Colors.blue : Colors.grey,
  child: ...,
)
```

### AnimatedSwitcher — transition بین widgets
```dart
AnimatedSwitcher(
  duration: Duration(milliseconds: 300),
  child: _isLoading ? CircularProgressIndicator() : Text('Done'),
)
```

### AnimatedCrossFade — دو widget
```dart
AnimatedCrossFade(
  firstChild: Text('Show'),
  secondChild: Text('Hide'),
  crossFadeState: _show ? CrossFadeState.showSecond : CrossFadeState.showFirst,
  duration: Duration(milliseconds: 300),
)
```

## کد مهم

`lib/main.dart` — دموی همهٔ implicit animations.

## Legacy note
`AnimatedContainer` و مشابه‌ها هنوز مدرن هستند — برای complex animations از `AnimationController` (جلسه ۷۷) استفاده کنید.

## خطاهای رایج
- `duration` خیلی کوتاه → animation ناواضح
- `curve` نامناسب → animation غیرطبیعی
- `AnimatedSwitcher` بدون `key` روی children → transition کار نمی‌کند

## جمع‌بندی
Implicit animations برای simple property changes عالی‌اند — بدون controller.

**جلسهٔ بعد:** AnimationController (Explicit).
