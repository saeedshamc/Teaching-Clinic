# پاسخ تمرین‌های جلسه ۲۳

## آسان
```dart
enum Day {
  sat, sun, mon, tue, wed, thu, fri;
  bool get isWeekend => this == sat || this == sun;
}

enum Planet {
  mercury(3.3, 2439.7), venus(4.87, 6051.8), earth(5.97, 6371.0);
  final double mass, radius;
  const Planet(this.mass, this.radius);
}
```

## متوسط
```dart
enum Grade {
  A, B, C, D, F;
  static Grade fromScore(int score) {
    if (score >= 90) return Grade.A;
    if (score >= 80) return Grade.B;
    if (score >= 70) return Grade.C;
    if (score >= 60) return Grade.D;
    return Grade.F;
  }
}
```

## سخت
```dart
enum Operator {
  add, subtract, multiply, divide;
  num apply(num a, num b) {
    switch (this) {
      case add: return a + b;
      case subtract: return a - b;
      case multiply: return a * b;
      case divide: return a / b;
    }
  }
}
```
