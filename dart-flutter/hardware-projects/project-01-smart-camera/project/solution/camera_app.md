# پاسخ پروژهٔ Camera App

از `lib/main.dart` به‌عنوان پایه استفاده کنید و این features را اضافه کنید:

```dart
// نمایش آخرین capture
if (_lastPhoto != null) Image.file(File(_lastPhoto!))

// Gallery
final dir = await getTemporaryDirectory();
final images = dir.listSync().whereType<File>().where((f) => f.path.endsWith('.jpg'));

// Burst mode
Timer.periodic(const Duration(milliseconds: 500), (_) => _takePhoto());
```
