# جلسه ۶۱ — CustomPaint و Drawing در Flutter

## اهداف یادگیری
- `CustomPaint` برای custom drawing
- `CustomPainter` class و `paint` method
- `Canvas` و `Paint` objects
- Drawing shapes: circle, rect, path, line
- `shouldRepaint` برای performance

## پیش‌نیازها
- جلسه‌های ۵۴–۶۰

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### CustomPaint basics
```dart
CustomPaint(
  size: Size(200, 200),
  painter: MyPainter(),
  child: Container(), // optional child
)
```

### CustomPainter
```dart
class MyPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.blue
      ..style = PaintingStyle.fill;

    canvas.drawCircle(
      Offset(size.width / 2, size.height / 2),
      50,
      paint,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
```

### Canvas methods
```dart
canvas.drawRect(Rect.fromLTWH(0, 0, 100, 100), paint);
canvas.drawCircle(Offset(50, 50), 25, paint);
canvas.drawLine(Offset(0, 0), Offset(100, 100), paint);
canvas.drawPath(myPath, paint);
canvas.drawRRect(RRect.fromRectAndRadius(rect, Radius.circular(10)), paint);
canvas.drawOval(rect, paint);
canvas.drawArc(rect, startAngle, sweepAngle, useCenter, paint);
```

### Paint properties
```dart
final paint = Paint()
  ..color = Colors.red
  ..style = PaintingStyle.stroke  // یا fill
  ..strokeWidth = 3.0
  ..strokeCap = StrokeCap.round
  ..shader = LinearGradient(colors: [Colors.red, Colors.blue]).createShader(rect);
```

### Path
```dart
final path = Path()
  ..moveTo(0, 0)
  ..lineTo(100, 0)
  ..lineTo(100, 100)
  ..close();

canvas.drawPath(path, paint);
```

### shouldRepaint
```dart
@override
bool shouldRepaint(covariant MyPainter oldDelegate) {
  return oldDelegate.color != color; // repaint only if color changed
}
```

## کد مهم

`lib/main.dart` — shapes, gradients, custom paths demos.

## خطاهای رایج
- `shouldRepaint` همیشه `true` → performance issues
- `Paint` object reuse → state bugs
- `canvas` methods با wrong coordinates → drawing errors
- فراموش کردن `size` در CustomPaint → zero size

## جمع‌بندی
- `CustomPaint` برای custom drawing
- `CustomPainter` با `paint` و `shouldRepaint`
- `Canvas` برای shapes، `Paint` برای style
- `Path` برای complex shapes
- `shouldRepaint` برای performance optimization

**جلسهٔ بعد:** پروژهٔ Layout.
