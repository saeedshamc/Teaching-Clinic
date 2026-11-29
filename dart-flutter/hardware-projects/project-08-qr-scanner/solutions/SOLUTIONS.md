# پاسخ تمرین‌های پروژه ۸

## آسان

### ۱. Format
```dart
Text('Format: ${barcode.format.name}')
```

### ۲. Beep
```dart
// با audioplayers: await player.play(AssetSource('beep.mp3'));
// یا HapticFeedback.mediumImpact()
```

## متوسط

### ۳. History
```dart
final List<String> _scanned = [];
// در onDetect: if (!_scanned.contains(raw)) { _scanned.add(raw); setState(() {}); }
```

### ۴. Filter
```dart
MobileScanner(
  controller: MobileScannerController(
    formats: [BarcodeFormat.qrCode],
  ),
)
```

## سخت

### ۵. QR generator
```dart
import 'package:qr_flutter/qr_flutter.dart';
QrImageView(data: url, size: 200)
```

### ۶. Deep link
```dart
if (raw.startsWith('https://')) {
  await launchUrl(Uri.parse(raw));
}
```
