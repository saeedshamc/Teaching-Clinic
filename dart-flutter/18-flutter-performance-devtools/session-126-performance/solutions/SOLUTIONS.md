# پاسخ تمرین‌های جلسه ۱۲۶

## آسان

### ۱. const constructors
```dart
// Before
Text('Title'),
Text('Subtitle'),

// After
const Text('Title'),
const Text('Subtitle'),
```
یا کل widget:
```dart
const Column(children: [
  Text('Title'),
  Text('Subtitle'),
])
```

### ۲. ListView.builder
```dart
ListView.builder(
  itemCount: 1000,
  itemBuilder: (context, i) => ListTile(
    title: Text('Item $i'),
  ),
)
```

## متوسط

### ۳. RepaintBoundary
```dart
ListView.builder(
  itemCount: 1000,
  itemBuilder: (context, i) => RepaintBoundary(
    child: ListTile(
      title: Text('Item $i'),
    ),
  ),
)
```

### ۴. compute
```dart
import 'package:flutter/foundation.dart';

List<Item> parseJson(String jsonString) {
  final decoded = jsonDecode(jsonString) as List;
  return decoded.map((e) => Item.fromJson(e)).toList();
}

// In async function:
final items = await compute(parseJson, jsonString);
```

## سخت

### ۵. ValueNotifier
```dart
final counter = ValueNotifier<int>(0);

// In build:
ValueListenableBuilder<int>(
  valueListenable: counter,
  builder: (context, value, child) {
    return Text('Count: $value');
  },
)

// Update:
counter.value++;
```

### ۶. CachedNetworkImage
```yaml
dependencies:
  cached_network_image: ^3.x
```
```dart
CachedNetworkImage(
  imageUrl: 'https://example.com/image.jpg',
  placeholder: (context, url) => const CircularProgressIndicator(),
  errorWidget: (context, url, error) => const Icon(Icons.error),
  memCacheWidth: 200,
  memCacheHeight: 200,
)
```

### ۷. Key for reorderable
```dart
ReorderableListView.builder(
  itemCount: items.length,
  onReorderItem: (oldIndex, newIndex) {
    setState(() {
      final item = items.removeAt(oldIndex);
      items.insert(newIndex, item);
    });
  },
  itemBuilder: (context, i) => ListTile(
    key: ValueKey(items[i].id), // Unique key
    title: Text(items[i].title),
  ),
)
```
