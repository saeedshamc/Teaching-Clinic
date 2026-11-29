# پروژهٔ جلسه ۳۳ — Live Sensor Data

## صورت پروژه
یک سیستم sensor data بسازید:
- `Stream<double> temperatureStream()` — هر ۵۰۰ms دمای تصادفی
- `Stream<int> humidityStream()` — هر ۷۰۰ms رطوبت تصادفی
- `combineLatest` یا merge برای نمایش هم‌زمان
- `take(10)` برای ۱۰ نمونه
- نمایش با timestamp

نمونه:
```
[0] Temp: 23.5°C | Humidity: 45%
[1] Temp: 24.1°C | Humidity: 44%
...
```

## پاسخ
`solution/main.dart`
