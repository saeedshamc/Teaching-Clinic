# پروژه ۹ — Audio Notes

## اهداف یادگیری
- `record` برای ضبط صدا
- `audioplayers` برای پخش
- `path_provider` برای مسیر فایل‌ها
- مدیریت recording lifecycle (start/stop/pause)

## پیش‌نیازها
- async/await و File I/O

## سخت‌افزار
- Microphone + Speaker

## تئوری
- `AudioRecorder().start(config, path)` ضبط را شروع می‌کند
- `stop()` فایل را برمی‌گرداند و ضبط را تمام می‌کند
- `AudioPlayer().play(DeviceFileSource(path))` پخش می‌کند
- `path_provider` مسیر documents directory را می‌دهد

## خطاها
- Android: `RECORD_AUDIO` permission در Manifest
- iOS: `NSMicrophoneUsageDescription` در Info.plist
- `record` permission را خودش request می‌کند با `hasPermission()`

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
