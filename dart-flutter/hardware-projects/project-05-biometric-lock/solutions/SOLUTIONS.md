# پاسخ تمرین‌های پروژه ۵

## آسان

### ۱. Available biometrics
```dart
final types = await _auth.getAvailableBiometrics();
// [BiometricType.fingerprint, BiometricType.face]
```

### ۲. PIN fallback
```dart
final pin = await showDialog<String>(...); // PIN dialog
if (pin == storedPin) _unlock();
```

## متوسط

### ۳. Inactivity lock
```dart
Timer? _inactivityTimer;
void _resetTimer() {
  _inactivityTimer?.cancel();
  _inactivityTimer = Timer(const Duration(minutes: 1), _lock);
}
// GestureDetector onTap: _resetTimer
```

### ۴. Persist session
```dart
final prefs = await SharedPreferences.getInstance();
await prefs.setBool('authenticated', true);
// در initState: _isAuthenticated = prefs.getBool('authenticated') ?? false;
```

## سخت

### ۵. Multi-factor
```dart
// ابتدا biometric، سپس PIN dialog
if (await _auth.authenticate(...)) {
  final pinOk = await _verifyPin();
  if (pinOk) _unlock();
}
```

### ۶. Cooldown
```dart
int _failCount = 0;
DateTime? _lockedUntil;
// اگر DateTime.now().isBefore(_lockedUntil) → deny
```
