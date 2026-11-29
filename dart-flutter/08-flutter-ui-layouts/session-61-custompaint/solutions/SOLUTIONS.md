# پاسخ تمرین‌های جلسه ۶۱

## آسان
```dart
class CirclePainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.blue;
    canvas.drawCircle(Offset(size.width/2, size.height/2), 50, paint);
  }
  @override
  bool shouldRepaint(covariant CustomPainter old) => false;
}

CustomPaint(size: Size(100,100), painter: CirclePainter())
```

## متوسط
```dart
// Gradient
final paint = Paint()
  ..shader = LinearGradient(colors: [Colors.red, Colors.blue]).createShader(rect);
canvas.drawRect(rect, paint);

// Path
final path = Path()
  ..moveTo(0,0)..lineTo(100,0)..lineTo(50,100)..close();
canvas.drawPath(path, paint);
```

## سخت
```dart
// shouldRepaint با animation
class AnimatedPainter extends CustomPainter {
  final double progress;
  AnimatedPainter(this.progress);

  @override
  bool shouldRepaint(covariant AnimatedPainter old) =>
      old.progress != progress;
}

// Bezier
path.quadraticBezierTo(cx, cy, endX, endY);
path.cubicTo(c1x, c1y, c2x, c2y, endX, endY);
```
