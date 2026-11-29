# پاسخ تمرین‌های پروژه ۱۵

## آسان

### ۱. Step progress
```dart
final goal = 10000;
LinearProgressIndicator(value: steps / goal)
Text('$steps / $goal steps')
```

### ۲. Activity detection
```dart
// magnitude variance → idle < walk < run
// threshold ها را با calibration تنظیم کنید
```

## متوسط

### ۳. Calories
```dart
// MET: walking=3.5, running=8, idle=1
// calories = MET * weight(kg) * hours
```

### ۴. Weekly chart
```dart
// sqflite: daily_steps table
// fl_chart BarChart با ۷ روز
```

## سخت

### ۵. Sleep detection
```dart
// ساعت ۲۲-۰۶ + movement < threshold → sleep mode
// wakeup = first high movement
```

### ۶. Health export
```dart
// health package یا native HealthKit/GoogleFit APIs
```
