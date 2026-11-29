# پاسخ تمرین‌های پروژه ۱

## آسان

### ۱. نمایش مسیر فایل
```dart
Text(_lastPhoto ?? 'No capture yet')
```

### ۲. Resolution
```dart
CameraController(camera, ResolutionPreset.max)
```

## متوسط

### ۳. Gallery
```dart
final files = Directory('${await getTemporaryDirectory()}/').listSync()
    .whereType<File>().where((f) => f.path.endsWith('.jpg'));
GridView.builder(itemCount: files.length, itemBuilder: (_, i) => Image.file(files[i]));
```

### ۴. Rotation
```dart
final rotated = cameras.firstWhere(
  (c) => c.lensDirection == cameras[_cameraIndex].lensDirection,
);
```

## سخت

### ۵. Burst mode
```dart
Timer? _burstTimer;
void _startBurst() => _burstTimer = Timer.periodic(
  const Duration(milliseconds: 500), (_) => _takePhoto());
void _stopBurst() => _burstTimer?.cancel();
// GestureDetector onLongPressStart/onLongPressEnd
```

### ۶. Save video
```dart
final dir = await getApplicationDocumentsPath();
final saved = await File(file.path).copy('$dir/video_${DateTime.now().millisecondsSinceEpoch}.mp4');
```
