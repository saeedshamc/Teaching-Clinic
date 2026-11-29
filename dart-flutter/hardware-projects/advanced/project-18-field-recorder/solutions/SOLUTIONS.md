# پاسخ تمرین‌های پروژه ۱۸

## آسان

### ۱. dB meter
```dart
final normalized = ((db + 160) / 160).clamp(0.0, 1.0);
final color = normalized < 0.3 ? Colors.green : normalized < 0.7 ? Colors.yellow : Colors.red;
```

### ۲. Timer
```dart
int _seconds = 0;
_timer = Timer.periodic(const Duration(seconds: 1), (_) => setState(() => _seconds++));
```

## متوسط

### ۳. Geo-tag
```dart
final pos = await Geolocator.getCurrentPosition();
final meta = {'lat': pos.latitude, 'lng': pos.longitude, 'file': filename};
await File('$filename.json').writeAsString(jsonEncode(meta));
```

### ۴. Waveform chart
```dart
LineChart(LineChartData(lineBarsData: [LineChartBarData(spots: _amplitudes)]))
```

## سخت

### ۵. Noise reduction
```dart
// ffmpeg یا native audio processing
// یا simple: threshold gate (silence below X dB → 0)
```

### ۶. Batch export
```dart
// ZIP all .m4a + .json files
// share_plus برای export
```
