# جلسه ۱۲۶ — بهینه‌سازی Performance

## اهداف یادگیری
- اصول 60fps و frame budget
- `const` constructors برای widgetهای تکراری
- `ListView.builder` به‌جای `ListView` برای لیست‌های بزرگ
- `RepaintBoundary` و `Key` برای بهینه‌سازی rebuild
- `compute` برای heavy computation
- Image optimization و caching

## پیش‌نیازها
- جلسه ۱۲۵ (DevTools)

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### اصول Performance
- **60fps** = 16.6ms per frame (UI + Raster)
- **120fps** = 8.3ms per frame
- UI thread: layout و build
- Raster thread: paint و composite

### const Constructors
```dart
// Bad — rebuild every time
Widget build(BuildContext context) {
  return Column(children: [
    Text('Title'),           // new widget every build
    Text('Subtitle'),        // new widget every build
  ]);
}

// Good — const widgets are cached
Widget build(BuildContext context) {
  return const Column(children: [
    Text('Title'),           // same instance, no rebuild
    Text('Subtitle'),
  ]);
}
```

### ListView.builder
```dart
// Bad — creates all widgets at once
ListView(
  children: List.generate(10000, (i) => ListTile(title: Text('Item $i'))),
)

// Good — lazy builds only visible items
ListView.builder(
  itemCount: 10000,
  itemBuilder: (context, i) => ListTile(title: Text('Item $i')),
)
```

### RepaintBoundary
```dart
// Prevent child from repainting when parent repaints
RepaintBoundary(
  child: ExpensiveWidget(),
)
```

### Key برای List Reordering
```dart
// بدون key — Flutter ممکن است state اشتباه assign کند
ListView.builder(
  itemBuilder: (context, i) => ItemWidget(item: items[i]),
)

// با key — state درست حفظ می‌شود
ListView.builder(
  itemBuilder: (context, i) => ItemWidget(
    key: ValueKey(items[i].id),
    item: items[i],
  ),
)
```

### compute برای Heavy Work
```dart
import 'package:flutter/foundation.dart';

// Bad — blocks UI thread
List<Item> parseJson(String json) {
  return jsonDecode(json).map((e) => Item.fromJson(e)).toList();
}

// Good — runs in separate isolate
final items = await compute(parseJson, jsonString);
```

### Image Optimization
```dart
// Cache network images
CachedNetworkImage(
  imageUrl: url,
  placeholder: (context, url) => CircularProgressIndicator(),
  errorWidget: (context, url, error) => Icon(Icons.error),
)

// Resize before display
Image.network(url, cacheWidth: 200, cacheHeight: 200)
```

### Avoid Unnecessary rebuilds
```dart
// Bad — setState in parent rebuilds everything
void _onChildChanged() => setState(() {});

// Good — use ValueNotifier or provider
final counter = ValueNotifier(0);
ValueListenableBuilder(
  valueListenable: counter,
  builder: (context, value, child) => Text('$value'),
)
```

## خطاهای رایج
- `setState` در `build` → infinite loop
- `ListView` برای لیست‌های بزرگ → memory + jank
- فراموش کردن `key` در لیست‌های reorderable → state bug
- heavy computation در `build` → UI freeze
- `Image.network` بدون cache → repeated downloads

## کد این جلسه
`lib/main.dart` یک اپ با لیست ۱۰۰۰ item و چند بهینه‌سازی پیاده می‌کند.

## جمع‌بندی
- `const` برای widgetهای ثابت
- `ListView.builder` برای لیست‌های بزرگ
- `RepaintBoundary` برای isolate کردن repaint
- `compute` برای heavy work
- `CachedNetworkImage` برای image caching

**جلسه بعد:** جلسه ۱۲۷ — پروژهٔ capstone Performance.
