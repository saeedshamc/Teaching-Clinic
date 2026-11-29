# پاسخ پروژهٔ Motion Analysis App

```dart
// CSV export
final csv = StringBuffer('time,x,y,z\n');
for (final e in _samples) {
  csv.writeln('${e.time},${e.x},${e.y},${e.z}');
}
await File('motion.csv').writeAsString(csv.toString());
```
