# پاسخ تمرین‌های جلسه ۷۹

## آسان
```dart
// Download animation.json from lottiefiles.com → assets/
Lottie.asset(
  'assets/animation.json',
  repeat: true,
  controller: _controller,
  onLoaded: (composition) {
    _controller.duration = composition.duration;
  },
)
```

## متوسط
```dart
// Network
Lottie.network('https://assets.lottiefiles.com/.../anim.json')

// Rive
import 'package:rive/rive.dart';
RiveAnimation.asset('assets/animation.riv')
```

## سخت
```dart
// Rive state machine
RiveAnimation.asset(
  'assets/anim.riv',
  stateMachines: ['State Machine 1'],
  onInit: (artboard) {
    final controller = StateMachineController.fromArtboard(artboard, 'State Machine 1');
    artboard.addController(controller!);
  },
)

// Lottie custom values
Lottie.asset(
  'assets/anim.json',
  frameRate: FrameRate.max,
  repeat: false,
  animate: true,
)
```
