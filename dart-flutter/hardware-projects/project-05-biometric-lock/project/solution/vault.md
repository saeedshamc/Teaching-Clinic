# پاسخ پروژهٔ Vault App

```dart
// Lock state
bool _locked = true;
// Session timeout
Timer.periodic(const Duration(minutes: 5), (_) { if (_locked) return; _lock(); });
// Biometric + PIN
final ok = await _auth.authenticate(localizedReason: 'Unlock vault');
if (ok) {
  final pin = await _showPinDialog();
  if (pin == _pin) _unlock();
}
```
