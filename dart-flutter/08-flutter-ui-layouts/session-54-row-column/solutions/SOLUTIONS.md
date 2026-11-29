# پاسخ تمرین‌های جلسه ۵۴

## آسان
```dart
Row(
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  children: [Text('A'), Text('B'), Text('C')],
)

Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [Text('Title'), Text('Sub')],
)
```

## متوسط
```dart
Row(children: [
  Expanded(flex: 2, child: Container(color: Colors.red)),
  Expanded(flex: 1, child: Container(color: Colors.blue)),
])

Row(children: [Icon(Icons.home), Spacer(), Icon(Icons.settings)])
```

## سخت
```dart
// Row در Row — باید Expanded استفاده شود
Row(children: [
  Expanded(child: Row(children: [Text('A'), Spacer(), Text('B')])),
])

// Column با ListView
Column(children: [
  Text('Header'),
  Expanded(child: ListView(...)), // بدون Expanded → error
])
```
