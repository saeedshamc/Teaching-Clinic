# پاسخ پروژهٔ Emergency Toolkit

```dart
// SOS sequence
Future<void> _sos() async {
  await TorchLight.enableTorch();
  await Vibration.vibrate(pattern: [0,200,100,200,100,200,300]); // ...
  await Future.delayed(const Duration(seconds: 5));
  await TorchLight.disableTorch();
}
```
