# پروژه ۲۰ — Emergency SOS Beacon (پیشرفته)

## اهداف یادگیری
- ترکیب Camera + Mic + GPS + Torch + Vibration
- SOS trigger (long press یا shake)
- Evidence capture: photo + audio + location همزمان
- Alert broadcast (SMS, MQTT, local network)

## پیش‌نیازها
- projects ۱، ۹، ۲، ۱۰
- Emergency response concepts

## سخت‌افزار
- همهٔ سنسورها: Camera, Mic, GPS, Flash, Vibration

## تئوری
- SOS trigger: `GestureDetector.onLongPress` یا shake detection
- Evidence: `camera.takePicture()` + `AudioRecorder.start()` + `Geolocator.getCurrentPosition()`
- Alert: `sms` package یا MQTT publish یا HTTP POST
- Morse code با torch: `TorchLight.enableTorch()/disableTorch()` با timing
- Vibration pattern برای haptic alert

## نکات
- Battery critical → reduce camera quality, disable flash
- Privacy: evidence encryption before upload
- `sms` package فقط URL scheme است (not direct SMS)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
