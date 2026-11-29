# جلسه ۵۵ — Stack و Flex در Flutter

## اهداف یادگیری
- `Stack` برای overlapping widgets
- `Positioned` برای absolute positioning
- `Align` و `Center` برای alignment
- `Flex` و `Expanded` برای custom layouts
- `Wrap` برای flowing children

## پیش‌نیازها
- جلسهٔ ۵۴ (Row/Column)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Stack — overlapping
```dart
Stack(
  children: [
    Container(color: Colors.blue, height: 200),
    Positioned(
      top: 20, left: 20,
      child: Icon(Icons.favorite, color: Colors.white),
    ),
    Positioned(
      bottom: 10, right: 10,
      child: Text('Badge'),
    ),
  ],
)
```

### Stack properties
```dart
Stack(
  alignment: Alignment.center,       // default alignment
  fit: StackFit.expand,              // non-positioned children fill stack
  clipBehavior: Clip.hardEdge,       // clipping
  children: [...],
)
```

### Align و Center
```dart
Align(alignment: Alignment.topRight, child: Text('Top right'));
Center(child: Text('Centered'));
FractionallySizedBox(widthFactor: 0.5, child: ...); // 50% width
```

### Flex — custom direction
```dart
Flex(
  direction: Axis.vertical, // یا horizontal
  children: [
    Expanded(child: Text('A')),
    Flexible(child: Text('B')),
  ],
)
// Row = Flex(direction: horizontal)
// Column = Flex(direction: vertical)
```

### Wrap — flowing
```dart
Wrap(
  spacing: 8,      // افقی فاصله
  runSpacing: 4,   // عمودی فاصله
  children: [
    Chip(label: Text('Dart')),
    Chip(label: Text('Flutter')),
    Chip(label: Text('Firebase')),
  ],
)
```

## کد مهم

`lib/main.dart` — Stack با Positioned، Align، Wrap demos.

## خطاهای رایج
- `Positioned` خارج از `Stack` → error
- `Stack` بدون `fit` → children ممکن است overflow شوند
- `Wrap` بدون `spacing` → widgets به هم می‌چسبند
- `Align` بدون `widthFactor/heightFactor` → full size

## جمع‌بندی
- Stack برای overlapping + Positioned برای absolute
- Align/Center برای relative positioning
- Flex برای custom layouts (Row/Column wrappers)
- Wrap برای flowing content

**جلسهٔ بعد:** ListView و GridView.
