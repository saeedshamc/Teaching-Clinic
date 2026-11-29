# پاسخ تمرین‌های جلسه ۵۵

## آسان
```dart
Stack(children: [
  Container(color: Colors.blue, height: 200),
  Positioned(top: 10, right: 10, child: Icon(Icons.star)),
])

Wrap(spacing: 8, children: [Chip(...), Chip(...)])
```

## متوسط
```dart
Align(alignment: Alignment.topLeft, child: Text('TL'));
Align(alignment: Alignment.bottomRight, child: Text('BR'));

Flex(direction: Axis.vertical, children: [
  Expanded(flex: 2, child: ...),
  Expanded(flex: 1, child: ...),
])
```

## سخت
```dart
// Card با overlay
Stack(children: [
  Image.network(url, fit: BoxFit.cover),
  Positioned(bottom: 0, left: 0, right: 0,
    child: Container(color: Colors.black54, child: Text(title))),
  Positioned(top: 8, right: 8, child: Badge(count: 5)),
])

// Wrap conditional
Wrap(children: [
  if (isAdmin) Chip(label: Text('Admin')),
  Chip(label: Text('User')),
])
```
