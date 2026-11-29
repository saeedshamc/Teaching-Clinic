# پروژه ۲۲ — Retro Game Console (پیشرفته)

## اهداف یادگیری
- D-pad لمسی با GestureDetector
- `vibration` برای haptic feedback
- `audioplayers` برای chiptune/8-bit audio
- بازی‌های retro (Snake, Tetris, Pong) با Flutter
- Game loop با Timer.periodic یا vsync

## پیش‌نیازها
- projects ۹ و ۱۰
- Game development concepts (game loop, sprites)

## سخت‌افزار
- Touch screen + Vibration + Speaker

## تئوری
- Game loop: `Timer.periodic(16ms)` برای 60fps
- Input: `GestureDetector` برای swipe/D-pad
- Rendering: `CustomPaint` برای sprites یا `Flame` engine
- Audio: `audioplayers` با .wav/.ogg retro sounds
- Vibration: `Vibration.vibrate()` برای hit feedback

## نکات
- `Flame` engine برای complex games (billiards, platformer)
- `flutter_animate` برای UI animations
- Save state با `shared_preferences`
- High score persistence

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
