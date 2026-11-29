# پروژه ۲۱ — Indoor Navigator (پیشرفته)

## اهداف یادگیری
- Pedestrian dead reckoning با accelerometer + magnetometer
- Step counting + heading → position estimation
- Floor plan mapping با CustomPainter
- Drift compensation و calibration

## پیش‌نیازها
- projects ۲، ۷، ۱۲
- Trigonometry و coordinate systems

## سخت‌افزار
- Accelerometer + Magnetometer + Gyroscope (IMU)

## تئوری
- Step detection: accelerometer magnitude peaks
- Step length: ~0.7m (average) یا calibrated
- Heading: magnetometer → degrees
- Position: `x += stepLength * sin(heading)`, `y += stepLength * cos(heading)`
- Drift: بدون GPS correction، error accumulates → need landmarks

## نکات
- Magnetic interference در buildings → calibration مهم است
- Step length varies by person → calibration walk
- `flutter_map` برای floor plan (custom tiles یا SVG overlay)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
