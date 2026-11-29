# پاسخ تمرین‌های پروژه ۲۰

## آسان

### ۱. Long-press SOS
```dart
GestureDetector(
  onLongPress: _startSOS,
  child: Container(color: Colors.red, child: Text('SOS')),
)
```

### ۲. Morse torch
```dart
Future<void> _morseSOS() async {
  // ... = 3× short, --- = 3× long, ... = 3× short
  for (int i = 0; i < 3; i++) { await _flash(100); await _gap(100); }
  for (int i = 0; i < 3; i++) { await _flash(300); await _gap(100); }
  for (int i = 0; i < 3; i++) { await _flash(100); await _gap(100); }
}
```

## متوسط

### ۳. SMS alert
```dart
final url = 'sms:+1234567890?body=${Uri.encodeComponent('SOS at $lat,$lng')}';
await launchUrl(Uri.parse(url));
```

### ۴. Evidence bundle
```dart
final zip = Archive();
zip.addFile(ArchiveFile('photo.jpg', photoBytes.length, photoBytes));
zip.addFile(ArchiveFile('audio.m4a', audioBytes.length, audioBytes));
zip.addFile(ArchiveFile('location.json', ...));
```

## سخت

### ۵. Background SOS
```dart
// foreground service (Android) یا background fetch (iOS)
// یا simple: wakelock + notification
```

### ۶. BLE mesh
```dart
// Broadcast SOS via BLE advertisement
// Nearby devices receive → relay
```
