# پاسخ تمرین‌های جلسه ۶۸

## آسان
```dart
GestureDetector(
  onTap: () => setState(() => count++),
  onDoubleTap: () => setState(() => count = 0),
  child: Text('$count'),
)

GestureDetector(
  onLongPress: () => showDialog(...),
  child: Card(...),
)
```

## متوسط
```dart
// Kanban
DragTarget<String>(
  onAccept: (data) => setState(() => columnB.add(data)),
  builder: ...,
)
Draggable<String>(
  data: item,
  feedback: Material(child: Card(child: Text(item))),
  childWhenDragging: Opacity(opacity: 0.3, child: Card(child: Text(item))),
  child: Card(child: Text(item)),
)

// Pinch zoom
GestureDetector(
  onScaleUpdate: (details) => setState(() => scale = details.scale),
  child: Transform.scale(scale: scale, child: Image.asset(...)),
)
```

## سخت
```dart
// Swipeable
Dismissible(
  key: Key(item.id),
  onDismissed: (_) => remove(item),
  background: Container(color: Colors.red),
  child: Card(...),
)

// GestureArena — child claims gesture first
GestureDetector(
  onTap: ..., // parent
  child: GestureDetector(
    onTap: ..., // child wins
    child: ...,
  ),
)
```
