# پاسخ تمرین‌های پروژه ۲۲

## آسان

### ۱. D-pad
```dart
// ۴ buttons با onTap → direction
// Vibration.vibrate(duration: 30) on press
```

### ۲. Snake pause
```dart
bool _paused = false;
// Space button یا tap → toggle _paused
// در game loop: if (!_paused) update();
```

## متوسط

### ۳. Tetris
```dart
// Grid: List<List<int>> 10×20
// Pieces: I, O, T, S, Z, J, L
// Line clear: full row → remove → score += 100 * lines
```

### ۴. High score
```dart
final prefs = await SharedPreferences.getInstance();
final high = prefs.getInt('high_score') ?? 0;
if (score > high) await prefs.setInt('high_score', score);
```

## سخت

### ۵. Multiplayer
```dart
// Player 1: touch left side (D-pad)
// Player 2: touch right side (buttons)
// Shared game state
```

### ۶. Game Boy UI
```dart
// Pixel font: Google Fonts 'Press Start 2P'
// LCD effect: green tint + scanlines overlay
// Bezel: rounded container با shadow
```
