# پاسخ تمرین‌های جلسه ۶۴

## آسان
```dart
ScaffoldMessenger.of(context).showSnackBar(
  SnackBar(
    content: Text('Deleted'),
    action: SnackBarAction(label: 'Undo', onPressed: () => restore()),
  ),
);

showDialog(
  context: context,
  builder: (context) => AlertDialog(
    title: Text('New Item'),
    content: TextField(controller: _controller),
    actions: [TextButton(...), FilledButton(...)],
  ),
);
```

## متوسط
```dart
showModalBottomSheet(
  context: context,
  showDragHandle: true,
  builder: (context) => ...,
);

Badge(
  label: Text('$count'),
  isLabelVisible: count > 0,
  child: Icon(Icons.notifications),
);
```

## سخت
```dart
Tooltip(
  message: 'Help',
  richMessage: TextSpan(children: [
    TextSpan(text: 'Bold ', style: TextStyle(fontWeight: FontWeight.bold)),
    TextSpan(text: 'normal'),
  ]),
  child: Icon(Icons.help),
);

MenuAnchor(
  builder: (context, controller, child) => MenuItemButton(
    onPressed: () => controller.isOpen ? controller.close() : controller.open(),
    child: Text('Menu'),
  ),
  menuChildren: [MenuItemButton(child: Text('Item'))],
);
```
