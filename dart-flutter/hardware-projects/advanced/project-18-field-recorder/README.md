# پروژه ۱۸ — Audio Field Recorder (پیشرفته)

## اهداف یادگیری
- `record` + `record_android` برای high-quality recording
- `onAmplitudeChanged` برای real-time dB meter
- `geolocator` برای geo-tag recordings
- `fl_chart` برای waveform visualization
- Export با metadata (JSON sidecar)

## پیش‌نیازها
- project ۹ و ۲
- Audio concepts (dB, frequency)

## سخت‌افزار
- Microphone + GPS + Speaker

## تئوری
- `AudioRecorder.onAmplitudeChanged(duration)` → dB stream
- `RecordConfig(encoder: AudioEncoder.aacLc, bitRate: 128000)`
- `Geolocator.getCurrentPosition()` → lat/lng در metadata
- Waveform: CustomPaint با amplitude history
- dB range: -160 (silence) تا 0 (max)

## نکات
- `RECORD_AUDIO` permission
- dB normalization: `(db + 160) / 160` → 0-1
- Long recordings → chunked storage

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
