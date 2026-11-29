# جلسه ۶۸ — Gesture و Drag

## اهداف یادگیری
- GestureDetector و callbacks
- Tap, double tap, long press
- Pan (drag) و scale
- Draggable و DragTarget
- Swipe to dismiss
- GestureArena و conflicts
- Custom gestures با Listener

## پیش‌نیازها
- جلسه‌های ۴۸–۶۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### GestureDetector — callbacks
```dart
GestureDetector(
  onTap: () {},
  onDoubleTap: () {},
  onLongPress: () {},
  onPanUpdate: (details) {},
  onScaleUpdate: (details) {},
  child: Container(...),
)
```

### Pan — drag آزاد
```dart
onPanUpdate: (details) {
  setState(() => _position += details.delta);
}
```

### Draggable/DragTarget — drag & drop
```dart
Draggable(
  data: item,
  feedback: Material(child: Text('Dragging')),
  childWhenDragging: Opacity(opacity: 0.3, child: Text('Item')),
  child: Text('Drag me'),
)
DragTarget(
  onAccept: (data) {},
  builder: (context, candidate, rejected) => Container(...),
)
```

## کد مهم

`lib/main.dart` — دموی همهٔ gestures.

## خطاهای رایج
- `GestureDetector` بدون `behavior: HitTestBehavior.opaque` روی Container خالی کار نمی‌کند
- `onPanUpdate` با `details.delta` نه `details.localPosition`
- Nested gestures — GestureArena برنده را انتخاب می‌کند

## جمع‌بندی
GestureDetector برای tap/pan/scale است؛ Draggable برای drag & drop.

**جلسهٔ بعد:** Dismissible و Lists.
