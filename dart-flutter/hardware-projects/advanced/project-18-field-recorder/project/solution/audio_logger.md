# پاسخ پروژهٔ Environmental Audio Logger

```dart
// Noise alert
if (db > -30) { // > ~60dB SPL
  _alertCount++;
  if (_alertCount > 10) showAlert('High noise detected');
}
// Report: avg dB, max dB, duration, location
```
