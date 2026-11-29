# پاسخ تمرین‌های پروژه ۳

## آسان

### ۱. Name fallback
```dart
final name = r.device.platformName.isNotEmpty
    ? r.device.platformName
    : r.advertisementData.advName;
```

### ۲. Refresh
```dart
onPressed: () { _results.clear(); _startScan(); }
```

## متوسط

### ۳. Services
```dart
await device.connect();
final services = await device.discoverServices();
for (final s in services) print(s.uuid);
```

### ۴. Sort by RSSI
```dart
_results.sort((a, b) => b.rssi.compareTo(a.rssi));
```

## سخت

### ۵. Read/write characteristic
```dart
final char = services.first.characteristics.first;
final value = await char.read();
await char.write([1, 2, 3]);
```

### ۶. Reconnect
```dart
device.connectionState.listen((state) {
  if (state == BluetoothConnectionState.disconnected) {
    device.connect();
  }
});
```
