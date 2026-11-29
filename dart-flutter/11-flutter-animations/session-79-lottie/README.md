# جلسه ۷۹ — Lottie و Rive (مقدماتی)

## اهداف یادگیری
- Lottie چیست و چرا (After Effects → JSON)
- `lottie` package setup
- Lottie.asset / Lottie.network / Lottie.memory
- Controller برای play/pause/repeat
- Rive چیست و تفاوت با Lottie
- `rive` package مقدماتی
- Custom animations با Lottie vs Rive
- Performance considerations

## پیش‌نیازها
- جلسه‌های ۷۶–۷۸

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Lottie — انیمیشن‌های vector
- خروجی After Effects به JSON
- سبک، scalable، smooth ۶۰fps
- مناسب برای loading، success، empty states

### Setup
```yaml
dependencies:
  lottie: ^3.3.1
```

### Usage
```dart
Lottie.asset('assets/animation.json')
Lottie.network('https://example.com/anim.json')
Lottie.memory(bytes)

// Controller
late final AnimationController _controller;
_controller = AnimationController(vsync: this);
Lottie.asset('...', controller: _controller, onLoaded: (composition) {
  _controller.duration = composition.duration;
});
```

### Rive — interactive animations
- State machines برای interactivity
-runtime قوی‌تر از Lottie
- مناسب برای complex interactive animations

## کد مهم

`lib/main.dart` — دموی Lottie با controller + placeholder برای asset.

## نکته
برای تست واقعی، یک فایل `.json` از lottiefiles.com دانلود و در `assets/` قرار دهید.

## جمع‌بندی
Lottie برای simple vector animations؛ Rive برای interactive complex ones.

**جلسهٔ بعد:** پروژهٔ انیمیشن.
